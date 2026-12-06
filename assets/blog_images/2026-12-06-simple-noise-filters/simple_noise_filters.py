#!/usr/bin/env python3
"""
Minimal comparison of simple denoising filters on a synthetic image.

Implements a box (mean) filter, a median filter, a patch-based non-local means
filter and a non-local median filter. Each is tested against Gaussian and
salt-and-pepper noise and scored with MSE and PSNR. Figures and a metrics table
are written under ./results/.
"""

from __future__ import annotations

import csv
from pathlib import Path

import matplotlib
import numpy as np

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from scipy.ndimage import median_filter as ndi_median
from scipy.ndimage import uniform_filter

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "results"
OUT.mkdir(parents=True, exist_ok=True)


def make_image(n: int = 96) -> np.ndarray:
    """Build a grayscale test image with smooth, flat and edge regions."""
    y, x = np.mgrid[0:n, 0:n].astype(np.float64)
    img = 0.5 + 0.2 * np.sin(2.0 * np.pi * x / n)
    img[(x - 0.35 * n) ** 2 + (y - 0.40 * n) ** 2 < (0.18 * n) ** 2] = 1.0
    img[(x > 0.55 * n) & (x < 0.85 * n) & (y > 0.55 * n) & (y < 0.85 * n)] = 0.15
    r = np.sqrt((x - 0.65 * n) ** 2 + (y - 0.32 * n) ** 2)
    img[(r > 0.12 * n) & (r < 0.17 * n)] = 1.0
    return np.clip(img, 0.0, 1.0)


def add_gaussian(img: np.ndarray, sigma: float, rng: np.random.Generator) -> np.ndarray:
    return np.clip(img + rng.normal(0.0, sigma, img.shape), 0.0, 1.0)


def add_impulse(img: np.ndarray, prob: float, rng: np.random.Generator) -> np.ndarray:
    out = img.copy()
    draw = rng.random(img.shape)
    out[draw < prob / 2.0] = 0.0
    out[(draw >= prob / 2.0) & (draw < prob)] = 1.0
    return out


def box_filter(img: np.ndarray, size: int = 5) -> np.ndarray:
    return uniform_filter(img, size=size, mode="reflect")


def median_filter(img: np.ndarray, size: int = 5) -> np.ndarray:
    return ndi_median(img, size=size, mode="reflect")


def non_local_means(img: np.ndarray, search: int = 7, patch: int = 3, h: float = 0.20) -> np.ndarray:
    """Patch-based non-local means with a mean squared patch distance."""
    n = img.shape[0]
    hp, hs = patch // 2, search // 2
    pad = hp + hs
    p = np.pad(img, pad, mode="reflect")
    base = p[pad:pad + n, pad:pad + n]
    acc = np.zeros_like(img)
    wsum = np.zeros_like(img)
    for dy in range(-hs, hs + 1):
        for dx in range(-hs, hs + 1):
            shifted = p[pad + dy:pad + dy + n, pad + dx:pad + dx + n]
            dist = uniform_filter((shifted - base) ** 2, size=patch, mode="reflect")
            w = np.exp(-dist / (h * h))
            acc += w * shifted
            wsum += w
    return acc / np.maximum(wsum, 1e-12)


def non_local_median(img: np.ndarray, search: int = 5, patch: int = 3, h: float = 0.40) -> np.ndarray:
    """Median of the neighbours whose patch is similar to the central one."""
    n = img.shape[0]
    hp, hs = patch // 2, search // 2
    pad = hp + hs
    p = np.pad(img, pad, mode="reflect")
    base = p[pad:pad + n, pad:pad + n]
    stack = []
    for dy in range(-hs, hs + 1):
        for dx in range(-hs, hs + 1):
            shifted = p[pad + dy:pad + dy + n, pad + dx:pad + dx + n]
            dist = uniform_filter((shifted - base) ** 2, size=patch, mode="reflect")
            stack.append(np.where(dist < h * h, shifted, np.nan))
    stack = np.stack(stack, axis=0)
    out = np.nanmedian(stack, axis=0)
    empty = np.all(np.isnan(stack), axis=0)
    if np.any(empty):
        out[empty] = ndi_median(img, size=patch, mode="reflect")[empty]
    return out


def mse_psnr(a: np.ndarray, b: np.ndarray) -> tuple[float, float]:
    mse = float(np.mean((a - b) ** 2))
    psnr = float(10.0 * np.log10(1.0 / mse)) if mse > 0 else float("inf")
    return mse, psnr


def run_case(clean: np.ndarray, noisy: np.ndarray, tag: str) -> list[tuple[str, float, float]]:
    filters = {
        "box": box_filter(noisy),
        "median": median_filter(noisy),
        "non-local means": non_local_means(noisy),
        "non-local median": non_local_median(noisy),
    }
    rows = [("noisy",) + mse_psnr(noisy, clean)]
    for name, res in filters.items():
        rows.append((name,) + mse_psnr(res, clean))

    panels = [("clean", clean), ("noisy", noisy)] + list(filters.items())
    fig, axes = plt.subplots(1, len(panels), figsize=(3.0 * len(panels), 3.4))
    for ax, (name, im) in zip(axes, panels):
        ax.imshow(im, cmap="gray", vmin=0.0, vmax=1.0)
        ax.set_title(name, fontsize=9)
        ax.axis("off")
    fig.tight_layout()
    fig.savefig(OUT / f"{tag}_results.png", dpi=160, bbox_inches="tight")
    plt.close(fig)
    return rows


def main() -> None:
    rng = np.random.default_rng(42)
    clean = make_image()
    gaussian = add_gaussian(clean, sigma=0.12, rng=rng)
    impulse = add_impulse(clean, prob=0.05, rng=rng)

    all_rows = []
    for tag, noisy in (("gaussian", gaussian), ("impulse", impulse)):
        rows = run_case(clean, noisy, tag)
        for name, mse, psnr in rows:
            all_rows.append([tag, name, f"{mse:.6f}", f"{psnr:.2f}"])

    with (OUT / "metrics.csv").open("w", newline="") as fh:
        writer = csv.writer(fh)
        writer.writerow(["noise", "filter", "mse", "psnr_db"])
        writer.writerows(all_rows)

    print("Simple noise filters")
    for tag, name, mse, psnr in all_rows:
        print(f"  {tag:8s} {name:18s} MSE={mse:>10s}  PSNR={psnr:>6s} dB")
    print(f"Wrote results to {OUT}")


if __name__ == "__main__":
    main()
