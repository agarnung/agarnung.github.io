---
title: Comparación de filtros de denoising con OpenCV.js
tags: [image processing, computer vision, programming, denoising]
style: fill
color: success
description: Implementación manual y comparación de filtros de media, media no local, mediana y mediana no local para eliminación de ruido, con PSNR, MSE, tiempos y demo interactiva
---

## Introducción

Implementamos manualmente cuatro filtros de eliminación de ruido (denoising) y los comparamos usando métricas objetivas. Los filtros implementados son:

- **Filtro de media** (box filter): promedio simple de píxeles vecinos.
- **Filtro de media no local** (non-local means): promedio ponderado basado en similitud de parches.
- **Filtro de mediana**: reemplaza cada píxel por la mediana de su vecindario.
- **Filtro de mediana no local**: variante adaptativa que considera parches similares.

Probamos estos filtros con dos tipos de ruido: **ruido gaussiano** y **ruido impulsional** (salt and pepper), y evaluamos los resultados usando las métricas **PSNR** (Peak Signal-to-Noise Ratio) y **MSE** (Mean Squared Error).

**TL;DR**:

- Implementación manual de filtros de denoising en JavaScript usando OpenCV.js.
- Comparación cuantitativa con métricas PSNR y MSE.
- Pruebas con ruido gaussiano e impulsional.
- Visualización interactiva de resultados.

## Demostración interactiva

### Carga una imagen

<div style="margin: 20px 0;">
  <input type="file" id="imageInput" accept="image/*" style="margin-bottom: 15px;">
  <button id="loadDefaultBtn" style="margin-left: 10px; padding: 8px 15px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer;">Cargar imagen de ejemplo</button>
  <div style="margin-top: 8px; color: #666; font-size: 13px;">
    Para que la comparación sea fluida, las imágenes grandes se reducen a un máximo de 480 px de lado. La imagen original se conserva para calcular PSNR y MSE.
  </div>
</div>

### Configuración de ruido

<div style="margin: 20px 0; padding: 15px; background: #f8f9fa; border-radius: 8px;">
  <div style="margin-bottom: 15px;">
    <label for="noiseTypeSelect" style="display: block; margin-bottom: 5px; font-weight: 500;">
      Tipo de ruido:
    </label>
    <select id="noiseTypeSelect" style="width: 100%; padding: 8px; border-radius: 4px; border: 1px solid #ddd;">
      <option value="gaussian">Ruido gaussiano</option>
      <option value="impulse">Ruido impulsional (salt and pepper)</option>
      <option value="both">Ruido mixto</option>
    </select>
  </div>

  <div style="margin-bottom: 15px;">
    <label for="gaussianNoiseSlider" style="display: block; margin-bottom: 5px; font-weight: 500;">
      Intensidad ruido gaussiano (σ): <span id="gaussianNoiseValue">20</span>
    </label>
    <input type="range" id="gaussianNoiseSlider" min="0" max="50" value="20" step="5" style="width: 100%;">
  </div>

  <div style="margin-bottom: 15px;">
    <label for="impulseNoiseSlider" style="display: block; margin-bottom: 5px; font-weight: 500;">
      Probabilidad ruido impulsional (%): <span id="impulseNoiseValue">5</span>
    </label>
    <input type="range" id="impulseNoiseSlider" min="0" max="20" value="5" step="1" style="width: 100%;">
  </div>

  <button id="applyNoiseBtn" style="padding: 10px 20px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer; width: 100%;">Aplicar ruido</button>
</div>

### Parámetros de filtros

<div style="margin: 20px 0; padding: 15px; background: #f8f9fa; border-radius: 8px;">
  <div style="margin-bottom: 15px;">
    <label for="kernelSizeSlider" style="display: block; margin-bottom: 5px; font-weight: 500;">
      Tamaño del kernel: <span id="kernelSizeValue">5</span>
    </label>
    <input type="range" id="kernelSizeSlider" min="3" max="15" value="5" step="2" style="width: 100%;">
    <small style="color: #666;">Valores impares: 3, 5, 7, 9, 11, 13, 15</small>
  </div>

  <div style="margin-bottom: 15px;">
    <label for="nlmSearchWindowSlider" style="display: block; margin-bottom: 5px; font-weight: 500;">
      Ventana de búsqueda NLM: <span id="nlmSearchWindowValue">21</span>
    </label>
    <input type="range" id="nlmSearchWindowSlider" min="5" max="31" value="15" step="2" style="width: 100%;">
  </div>

  <div style="margin-bottom: 15px;">
    <label for="nlmPatchSizeSlider" style="display: block; margin-bottom: 5px; font-weight: 500;">
      Tamaño de parche NLM: <span id="nlmPatchSizeValue">5</span>
    </label>
    <input type="range" id="nlmPatchSizeSlider" min="3" max="11" value="3" step="2" style="width: 100%;">
  </div>

  <div style="margin-bottom: 15px;">
    <label for="nlmHSlider" style="display: block; margin-bottom: 5px; font-weight: 500;">
      Parámetro h NLM: <span id="nlmHValue">10</span>
    </label>
    <input type="range" id="nlmHSlider" min="1" max="30" value="10" step="1" style="width: 100%;">
  </div>

  <button id="applyFiltersBtn" style="padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; width: 100%;">Aplicar filtros</button>
</div>

### Resultados

<div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin: 20px 0;">
  <div>
    <h4 style="text-align: center;">Imagen original</h4>
    <canvas id="originalCanvas" style="max-width: 100%; border: 1px solid #ddd; border-radius: 4px;"></canvas>
  </div>
  <div>
    <h4 style="text-align: center;">Imagen con ruido</h4>
    <canvas id="noisyCanvas" style="max-width: 100%; border: 1px solid #ddd; border-radius: 4px;"></canvas>
  </div>
  <div>
    <h4 style="text-align: center;">Filtro de media</h4>
    <canvas id="meanCanvas" style="max-width: 100%; border: 1px solid #ddd; border-radius: 4px;"></canvas>
  </div>
  <div>
    <h4 style="text-align: center;">Filtro de media no local</h4>
    <canvas id="nlmCanvas" style="max-width: 100%; border: 1px solid #ddd; border-radius: 4px;"></canvas>
  </div>
  <div>
    <h4 style="text-align: center;">Filtro de mediana</h4>
    <canvas id="medianCanvas" style="max-width: 100%; border: 1px solid #ddd; border-radius: 4px;"></canvas>
  </div>
  <div>
    <h4 style="text-align: center;">Filtro de mediana no local</h4>
    <canvas id="nlmMedianCanvas" style="max-width: 100%; border: 1px solid #ddd; border-radius: 4px;"></canvas>
  </div>
</div>

### Métricas de calidad

<div style="margin: 20px 0; padding: 15px; background: #f8f9fa; border-radius: 8px;">
  <table id="metricsTable" style="width: 100%; border-collapse: collapse;">
    <thead>
      <tr style="background: #e9ecef;">
        <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Filtro</th>
        <th style="padding: 10px; border: 1px solid #ddd; text-align: center;">PSNR (dB)</th>
        <th style="padding: 10px; border: 1px solid #ddd; text-align: center;">MSE</th>
        <th style="padding: 10px; border: 1px solid #ddd; text-align: center;">Tiempo (ms)</th>
      </tr>
    </thead>
    <tbody id="metricsTableBody">
      <tr>
        <td style="padding: 10px; border: 1px solid #ddd;">Imagen con ruido</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">-</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">-</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">-</td>
      </tr>
      <tr>
        <td style="padding: 10px; border: 1px solid #ddd;">Filtro de media</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">-</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">-</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">-</td>
      </tr>
      <tr>
        <td style="padding: 10px; border: 1px solid #ddd;">Filtro de media no local</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">-</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">-</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">-</td>
      </tr>
      <tr>
        <td style="padding: 10px; border: 1px solid #ddd;">Filtro de mediana</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">-</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">-</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">-</td>
      </tr>
      <tr>
        <td style="padding: 10px; border: 1px solid #ddd;">Filtro de mediana no local</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">-</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">-</td>
        <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">-</td>
      </tr>
    </tbody>
  </table>
</div>

<p id="statusText" style="margin-top: 10px; color: #666; text-align: center;">Carga una imagen para comenzar</p>

---

<script async src="https://docs.opencv.org/4.8.0/opencv.js" type="text/javascript"></script>

<script>
let cvReady = false;
let originalMat = null;
let noisyMat = null;
let meanFiltered = null;
let nlmFiltered = null;
let medianFiltered = null;
let nlmMedianFiltered = null;
const MAX_SIDE = 480;
const filterTimes = { mean: null, nlm: null, median: null, nlmMedian: null };

function initializeOpenCV() {
  if (cv instanceof Promise) {
    cv.then((resolvedCv) => {
      window.cv = resolvedCv;
      cvReady = true;
      console.log('OpenCV.js (Promise) está listo');
      onOpenCVInitialized();
    }).catch(err => {
      console.error('Error cargando OpenCV:', err);
      document.getElementById('statusText').textContent = 'Error cargando OpenCV.js';
    });
  } else if (cv && cv.onRuntimeInitialized) {
    cv['onRuntimeInitialized'] = () => {
      cvReady = true;
      console.log('OpenCV.js (onRuntimeInitialized) está listo');
      onOpenCVInitialized();
    };
  } else {
    setTimeout(() => {
      if (typeof cv !== 'undefined' && cv.Mat) {
        cvReady = true;
        onOpenCVInitialized();
      } else {
        document.getElementById('statusText').textContent = 
          'Error: No se pudo inicializar OpenCV.js';
      }
    }, 500);
  }
}

function onOpenCVInitialized() {
  document.getElementById('statusText').textContent = 'OpenCV.js cargado. Carga una imagen para comenzar.';
  document.getElementById('loadDefaultBtn').disabled = false;
  document.getElementById('imageInput').disabled = false;
  loadDefaultImage();
}

if (typeof cv === 'undefined') {
  document.addEventListener('DOMContentLoaded', function() {
    const opencvScript = document.querySelector('script[src*="opencv.js"]');
    if (opencvScript) {
      opencvScript.onload = initializeOpenCV;
    } else {
      setTimeout(initializeOpenCV, 1000);
    }
  });
} else {
  initializeOpenCV();
}

function drawTestImage(canvas) {
  canvas.width = 400;
  canvas.height = 400;
  const ctx = canvas.getContext('2d');
  
  // Crear imagen de prueba con patrones
  const gradient = ctx.createLinearGradient(0, 0, 400, 400);
  gradient.addColorStop(0, '#ff0000');
  gradient.addColorStop(0.5, '#00ff00');
  gradient.addColorStop(1, '#0000ff');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 400, 400);
  
  ctx.fillStyle = 'white';
  ctx.beginPath();
  ctx.arc(200, 200, 100, 0, 2 * Math.PI);
  ctx.fill();
  
  ctx.fillStyle = 'black';
  ctx.font = '48px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Test', 200, 220);
}

function loadDefaultImage() {
  const canvas = document.createElement('canvas');
  drawTestImage(canvas);
  processImageFromCanvas(canvas);
}

function previewDefaultImage() {
  if (cvReady) return;
  drawTestImage(document.getElementById('originalCanvas'));
  const status = document.getElementById('statusText');
  if (status.textContent === 'Carga una imagen para comenzar') {
    status.textContent = 'Imagen de ejemplo cargada. Esperando a OpenCV.js...';
  }
}

function processImageFromCanvas(canvas, info) {
  if (typeof cv === 'undefined' || !cvReady) {
    document.getElementById('statusText').textContent = 'Esperando a que OpenCV.js se cargue...';
    return;
  }
  
  if (!canvas || canvas.width === 0 || canvas.height === 0) {
    document.getElementById('statusText').textContent = 'Error: Canvas inválido';
    return;
  }
  
  try {
    if (originalMat && !originalMat.isDeleted()) {
      originalMat.delete();
    }
    
    originalMat = cv.imread(canvas);
    
    if (originalMat.empty()) {
      document.getElementById('statusText').textContent = 'Error: No se pudo cargar la imagen';
      return;
    }
    
    cv.imshow('originalCanvas', originalMat);
    document.getElementById('statusText').textContent = 'Imagen cargada' + (info ? ' (' + info + ')' : '') + '. Aplica ruido para comenzar.';
  } catch (e) {
    console.error('Error procesando imagen:', e);
    document.getElementById('statusText').textContent = 'Error: ' + e.message;
  }
}

// Función para añadir ruido gaussiano
function addGaussianNoise(src, dst, sigma) {
  const rows = src.rows;
  const cols = src.cols;
  const channels = src.channels();
  
  if (src !== dst) src.copyTo(dst);
  const data = dst.data;
  
  for (let i = 0; i < data.length; i += channels) {
    for (let c = 0; c < channels; c++) {
      if (c === 3) continue; // Skip alpha channel
      
      // Generar ruido gaussiano usando Box-Muller transform
      const u1 = Math.max(Math.random(), 1e-12);
      const u2 = Math.random();
      const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      const noise = z * sigma;
      
      let value = data[i + c] + noise;
      value = Math.max(0, Math.min(255, value));
      data[i + c] = Math.round(value);
    }
  }
}

// Función para añadir ruido impulsional (salt and pepper)
function addImpulseNoise(src, dst, probability) {
  const rows = src.rows;
  const cols = src.cols;
  const channels = src.channels();
  
  if (src !== dst) src.copyTo(dst);
  const data = dst.data;
  const prob = probability / 100.0;
  
  for (let i = 0; i < data.length; i += channels) {
    if (Math.random() < prob) {
      const salt = Math.random() < 0.5;
      for (let c = 0; c < channels; c++) {
        if (c === 3) continue; // Skip alpha channel
        data[i + c] = salt ? 255 : 0;
      }
    }
  }
}

// Filtro de media (box filter) manual
function meanFilter(src, dst, kernelSize) {
  const rows = src.rows;
  const cols = src.cols;
  const channels = src.channels();
  const halfKernel = Math.floor(kernelSize / 2);
  
  const srcData = src.data;
  const dstData = dst.data;
  
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      for (let c = 0; c < channels; c++) {
        if (c === 3) {
          dstData[(y * cols + x) * channels + c] = srcData[(y * cols + x) * channels + c];
          continue;
        }
        
        let sum = 0;
        let count = 0;
        
        for (let ky = -halfKernel; ky <= halfKernel; ky++) {
          for (let kx = -halfKernel; kx <= halfKernel; kx++) {
            const ny = y + ky;
            const nx = x + kx;
            
            if (ny >= 0 && ny < rows && nx >= 0 && nx < cols) {
              sum += srcData[(ny * cols + nx) * channels + c];
              count++;
            }
          }
        }
        
        dstData[(y * cols + x) * channels + c] = Math.round(sum / count);
      }
    }
  }
}

// Filtro de mediana manual
function medianFilter(src, dst, kernelSize) {
  const rows = src.rows;
  const cols = src.cols;
  const channels = src.channels();
  const halfKernel = Math.floor(kernelSize / 2);
  
  const srcData = src.data;
  const dstData = dst.data;
  const values = [];
  
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      for (let c = 0; c < channels; c++) {
        if (c === 3) {
          dstData[(y * cols + x) * channels + c] = srcData[(y * cols + x) * channels + c];
          continue;
        }
        
        values.length = 0;
        
        for (let ky = -halfKernel; ky <= halfKernel; ky++) {
          for (let kx = -halfKernel; kx <= halfKernel; kx++) {
            const ny = y + ky;
            const nx = x + kx;
            
            if (ny >= 0 && ny < rows && nx >= 0 && nx < cols) {
              values.push(srcData[(ny * cols + nx) * channels + c]);
            }
          }
        }
        
        // Ordenar y tomar mediana
        values.sort((a, b) => a - b);
        const median = values[Math.floor(values.length / 2)];
        dstData[(y * cols + x) * channels + c] = median;
      }
    }
  }
}

// Filtro de media no local (simplificado)
function nonLocalMeansFilter(src, dst, searchWindow, patchSize, h) {
  const rows = src.rows;
  const cols = src.cols;
  const channels = src.channels();
  const halfSearch = Math.floor(searchWindow / 2);
  const halfPatch = Math.floor(patchSize / 2);
  
  const srcData = src.data;
  const dstData = dst.data;
  
  // Convertir a escala de grises para comparación de parches
  let gray = new cv.Mat();
  cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY);
  const grayData = gray.data;
  
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let weightSum = 0;
      let weightedSum = [0, 0, 0, 0];
      
      // Parche central
      let centerPatch = [];
      for (let py = -halfPatch; py <= halfPatch; py++) {
        for (let px = -halfPatch; px <= halfPatch; px++) {
          const cy = y + py;
          const cx = x + px;
          if (cy >= 0 && cy < rows && cx >= 0 && cx < cols) {
            centerPatch.push(grayData[cy * cols + cx]);
          } else {
            centerPatch.push(0);
          }
        }
      }
      
      // Buscar en ventana de búsqueda
      for (let sy = -halfSearch; sy <= halfSearch; sy++) {
        for (let sx = -halfSearch; sx <= halfSearch; sx++) {
          const ny = y + sy;
          const nx = x + sx;
          
          if (ny >= 0 && ny < rows && nx >= 0 && nx < cols) {
            // Calcular parche de referencia
            let refPatch = [];
            for (let py = -halfPatch; py <= halfPatch; py++) {
              for (let px = -halfPatch; px <= halfPatch; px++) {
                const rcy = ny + py;
                const rcx = nx + px;
                if (rcy >= 0 && rcy < rows && rcx >= 0 && rcx < cols) {
                  refPatch.push(grayData[rcy * cols + rcx]);
                } else {
                  refPatch.push(0);
                }
              }
            }
            
            // Distancia media cuadrática entre parches (SSD normalizado)
            let dist2 = 0;
            for (let i = 0; i < centerPatch.length; i++) {
              const diff = centerPatch[i] - refPatch[i];
              dist2 += diff * diff;
            }
            dist2 /= centerPatch.length;
            
            // Peso estándar de NLM: exp(-d² / h²)
            const weight = Math.exp(-dist2 / (h * h));
            weightSum += weight;
            
            // Acumular valores ponderados
            for (let c = 0; c < channels; c++) {
              weightedSum[c] += srcData[(ny * cols + nx) * channels + c] * weight;
            }
          }
        }
      }
      
      // Normalizar
      if (weightSum > 0) {
        for (let c = 0; c < channels; c++) {
          dstData[(y * cols + x) * channels + c] = Math.round(weightedSum[c] / weightSum);
        }
      } else {
        for (let c = 0; c < channels; c++) {
          dstData[(y * cols + x) * channels + c] = srcData[(y * cols + x) * channels + c];
        }
      }
    }
  }
  
  gray.delete();
}

// Filtro de mediana no local (adaptativo)
function nonLocalMedianFilter(src, dst, searchWindow, patchSize, kernelSize, h) {
  const rows = src.rows;
  const cols = src.cols;
  const channels = src.channels();
  const halfSearch = Math.floor(searchWindow / 2);
  const halfPatch = Math.floor(patchSize / 2);
  const halfKernel = Math.floor(kernelSize / 2);

  const srcData = src.data;
  const dstData = dst.data;

  // Convertir a escala de grises para comparar parches una sola vez por píxel
  let gray = new cv.Mat();
  cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY);
  const grayData = gray.data;

  const patchLen = (2 * halfPatch + 1) * (2 * halfPatch + 1);

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      // Parche central (gris) reutilizado para todos los canales
      const centerPatch = [];
      for (let py = -halfPatch; py <= halfPatch; py++) {
        for (let px = -halfPatch; px <= halfPatch; px++) {
          const cy = y + py;
          const cx = x + px;
          centerPatch.push((cy >= 0 && cy < rows && cx >= 0 && cx < cols)
            ? grayData[cy * cols + cx] : 0);
        }
      }

      // Buscar parches similares UNA vez y reutilizar sus posiciones
      const similar = [];
      for (let sy = -halfSearch; sy <= halfSearch; sy++) {
        for (let sx = -halfSearch; sx <= halfSearch; sx++) {
          const ny = y + sy;
          const nx = x + sx;
          if (ny < 0 || ny >= rows || nx < 0 || nx >= cols) continue;

          let dist2 = 0;
          for (let py = -halfPatch; py <= halfPatch; py++) {
            for (let px = -halfPatch; px <= halfPatch; px++) {
              const rcy = ny + py;
              const rcx = nx + px;
              const ref = (rcy >= 0 && rcy < rows && rcx >= 0 && rcx < cols)
                ? grayData[rcy * cols + rcx] : 0;
              const c = centerPatch[(py + halfPatch) * (2 * halfPatch + 1) + (px + halfPatch)];
              const diff = c - ref;
              dist2 += diff * diff;
            }
          }
          dist2 /= patchLenSafe(patchLen);
          if (dist2 < h * h) similar.push([ny, nx]);
        }
      }

      for (let c = 0; c < channels; c++) {
        if (c === 3) {
          dstData[(y * cols + x) * channels + c] = srcData[(y * cols + x) * channels + c];
          continue;
        }

        let values;
        if (similar.length >= kernelSize * kernelSize) {
          values = similar.map(([ny, nx]) => srcData[(ny * cols + nx) * channels + c]);
        } else {
          values = [];
          for (let ky = -halfKernel; ky <= halfKernel; ky++) {
            for (let kx = -halfKernel; kx <= halfKernel; kx++) {
              const ny = y + ky;
              const nx = x + kx;
              if (ny >= 0 && ny < rows && nx >= 0 && nx < cols) {
                values.push(srcData[(ny * cols + nx) * channels + c]);
              }
            }
          }
        }

        values.sort((a, b) => a - b);
        dstData[(y * cols + x) * channels + c] = values[Math.floor(values.length / 2)];
      }
    }
  }

  gray.delete();
}

function patchLenSafe(n) {
  return Math.max(1, n);
}

// Calcular MSE
function calculateMSE(img1, img2) {
  if (img1.rows !== img2.rows || img1.cols !== img2.cols) {
    return Infinity;
  }
  
  const rows = img1.rows;
  const cols = img1.cols;
  const channels = img1.channels();
  const data1 = img1.data;
  const data2 = img2.data;
  
  let sum = 0;
  let count = 0;
  
  for (let i = 0; i < data1.length; i += channels) {
    for (let c = 0; c < channels; c++) {
      if (c === 3) continue; // Skip alpha
      const diff = data1[i + c] - data2[i + c];
      sum += diff * diff;
      count++;
    }
  }
  
  return sum / count;
}

// Calcular PSNR
function calculatePSNR(img1, img2) {
  const mse = calculateMSE(img1, img2);
  if (mse === 0 || mse === Infinity) {
    return Infinity;
  }
  const maxPixel = 255.0;
  return 20 * Math.log10(maxPixel / Math.sqrt(mse));
}

// Aplicar ruido
function applyNoise() {
  if (!cvReady || !originalMat || originalMat.empty()) {
    document.getElementById('statusText').textContent = 'Por favor, carga una imagen primero.';
    return;
  }
  
  try {
    const noiseType = document.getElementById('noiseTypeSelect').value;
    const gaussianSigma = parseInt(document.getElementById('gaussianNoiseSlider').value);
    const impulseProb = parseInt(document.getElementById('impulseNoiseSlider').value);
    
    if (noisyMat && !noisyMat.isDeleted()) {
      noisyMat.delete();
    }
    
    noisyMat = new cv.Mat();
    originalMat.copyTo(noisyMat);
    
    if (noiseType === 'gaussian' || noiseType === 'both') {
      addGaussianNoise(noisyMat, noisyMat, gaussianSigma);
    }
    
    if (noiseType === 'impulse' || noiseType === 'both') {
      addImpulseNoise(noisyMat, noisyMat, impulseProb);
    }
    
    cv.imshow('noisyCanvas', noisyMat);
    document.getElementById('statusText').textContent = 'Ruido aplicado. Ahora aplica los filtros.';
  } catch (e) {
    console.error('Error aplicando ruido:', e);
    document.getElementById('statusText').textContent = 'Error: ' + e.message;
  }
}

// Aplicar filtros
function applyFilters() {
  if (!cvReady || !noisyMat || noisyMat.empty()) {
    document.getElementById('statusText').textContent = 'Por favor, aplica ruido primero.';
    return;
  }
  
  try {
    const kernelSize = parseInt(document.getElementById('kernelSizeSlider').value);
    const searchWindow = parseInt(document.getElementById('nlmSearchWindowSlider').value);
    const patchSize = parseInt(document.getElementById('nlmPatchSizeSlider').value);
    const h = parseInt(document.getElementById('nlmHSlider').value);
    
    // Limpiar resultados anteriores
    if (meanFiltered && !meanFiltered.isDeleted()) meanFiltered.delete();
    if (nlmFiltered && !nlmFiltered.isDeleted()) nlmFiltered.delete();
    if (medianFiltered && !medianFiltered.isDeleted()) medianFiltered.delete();
    if (nlmMedianFiltered && !nlmMedianFiltered.isDeleted()) nlmMedianFiltered.delete();
    
    // Crear matrices de salida
    meanFiltered = new cv.Mat(noisyMat.rows, noisyMat.cols, noisyMat.type());
    nlmFiltered = new cv.Mat(noisyMat.rows, noisyMat.cols, noisyMat.type());
    medianFiltered = new cv.Mat(noisyMat.rows, noisyMat.cols, noisyMat.type());
    nlmMedianFiltered = new cv.Mat(noisyMat.rows, noisyMat.cols, noisyMat.type());
    
    // Reiniciar métricas y tiempos
    for (const row of document.getElementById('metricsTableBody').children) {
      row.children[1].textContent = '-';
      row.children[2].textContent = '-';
      row.children[3].textContent = '-';
    }
    for (const k of Object.keys(filterTimes)) filterTimes[k] = null;

    const status = (txt) => document.getElementById('statusText').textContent = txt;
    status('Aplicando filtro de media...');
    
    // Cada filtro se ejecuta en un tick distinto para que el navegador repinte
    setTimeout(() => {
      const t0 = performance.now();
      meanFilter(noisyMat, meanFiltered, kernelSize);
      filterTimes.mean = performance.now() - t0;
      cv.imshow('meanCanvas', meanFiltered);
      status('Filtro de media listo. Aplicando mediana...');
      
      setTimeout(() => {
        const t1 = performance.now();
        medianFilter(noisyMat, medianFiltered, kernelSize);
        filterTimes.median = performance.now() - t1;
        cv.imshow('medianCanvas', medianFiltered);
        status('Mediana lista. Aplicando media no local...');
        
        setTimeout(() => {
          const t2 = performance.now();
          nonLocalMeansFilter(noisyMat, nlmFiltered, searchWindow, patchSize, h);
          filterTimes.nlm = performance.now() - t2;
          cv.imshow('nlmCanvas', nlmFiltered);
          status('Media no local lista. Aplicando mediana no local...');
          
          setTimeout(() => {
            const t3 = performance.now();
            nonLocalMedianFilter(noisyMat, nlmMedianFiltered, searchWindow, patchSize, kernelSize, h);
            filterTimes.nlmMedian = performance.now() - t3;
            cv.imshow('nlmMedianCanvas', nlmMedianFiltered);
            
            calculateMetrics();
            const total = [filterTimes.mean, filterTimes.median, filterTimes.nlm, filterTimes.nlmMedian]
              .filter(v => Number.isFinite(v)).reduce((a, b) => a + b, 0);
            status(`Filtros aplicados en ${total.toFixed(0)} ms (${noisyMat.cols}×${noisyMat.rows}).`);
          }, 20);
        }, 20);
      }, 20);
    }, 20);
    
  } catch (e) {
    console.error('Error aplicando filtros:', e);
    document.getElementById('statusText').textContent = 'Error: ' + e.message;
  }
}

// Calcular y mostrar métricas
function calculateMetrics() {
  if (!originalMat || !noisyMat) return;
  
  const rows = document.getElementById('metricsTableBody').children;
  const values = {};
  const set = (i, mat, timeKey) => {
    const psnr = calculatePSNR(originalMat, mat);
    const mse = calculateMSE(originalMat, mat);
    const t = filterTimes[timeKey];
    values[i] = {
      psnr: Number.isFinite(psnr) ? Number(psnr.toFixed(2)) : psnr,
      mse: Number.isFinite(mse) ? Number(mse.toFixed(2)) : mse,
      t: Number.isFinite(t) ? Number(t.toFixed(0)) : null,
    };
    rows[i].children[1].textContent = Number.isFinite(psnr) ? psnr.toFixed(2) : '∞';
    rows[i].children[2].textContent = Number.isFinite(mse) ? mse.toFixed(2) : '0.00';
    rows[i].children[3].textContent = Number.isFinite(t) ? t.toFixed(0) : '-';
  };
  
  // Limpiar negritas anteriores
  for (const row of rows) {
    for (let c = 1; c <= 3; c++) row.children[c].style.fontWeight = '';
  }
  
  set(0, noisyMat, null);
  if (meanFiltered && !meanFiltered.isDeleted()) set(1, meanFiltered, 'mean');
  if (nlmFiltered && !nlmFiltered.isDeleted()) set(2, nlmFiltered, 'nlm');
  if (medianFiltered && !medianFiltered.isDeleted()) set(3, medianFiltered, 'median');
  if (nlmMedianFiltered && !nlmMedianFiltered.isDeleted()) set(4, nlmMedianFiltered, 'nlmMedian');
  
  // Mejor solo entre los filtros (no la imagen con ruido), con empate a la centésima
  const candidates = [1, 2, 3, 4].filter(i => values[i]);
  const best = (key, higherIsBetter) => {
    let target = null;
    for (const i of candidates) {
      const v = values[i][key];
      if (v === null || v === undefined) continue;
      if (target === null) { target = v; continue; }
      if (higherIsBetter ? v > target : v < target) target = v;
    }
    return target;
  };
  const mark = (col, key, target) => {
    if (target === null) return;
    for (const i of candidates) {
      if (values[i][key] === target) rows[i].children[col].style.fontWeight = '800';
    }
  };
  
  mark(1, 'psnr', best('psnr', true));
  mark(2, 'mse', best('mse', false));
  mark(3, 't', best('t', false));
}

// Event listeners
document.getElementById('imageInput').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(event) {
      const img = new Image();
      img.onload = function() {
        const scale = Math.min(1, MAX_SIDE / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        processImageFromCanvas(canvas, img.width + '×' + img.height + (scale < 1 ? ' → ' + canvas.width + '×' + canvas.height : ''));
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  }
});

document.getElementById('loadDefaultBtn').addEventListener('click', function() {
  loadDefaultImage();
});

document.getElementById('applyNoiseBtn').addEventListener('click', function() {
  applyNoise();
});

document.getElementById('applyFiltersBtn').addEventListener('click', function() {
  applyFilters();
});

// Sliders
document.getElementById('gaussianNoiseSlider').addEventListener('input', function(e) {
  document.getElementById('gaussianNoiseValue').textContent = e.target.value;
});

document.getElementById('impulseNoiseSlider').addEventListener('input', function(e) {
  document.getElementById('impulseNoiseValue').textContent = e.target.value;
});

document.getElementById('kernelSizeSlider').addEventListener('input', function(e) {
  document.getElementById('kernelSizeValue').textContent = e.target.value;
});

document.getElementById('nlmSearchWindowSlider').addEventListener('input', function(e) {
  document.getElementById('nlmSearchWindowValue').textContent = e.target.value;
});

document.getElementById('nlmPatchSizeSlider').addEventListener('input', function(e) {
  document.getElementById('nlmPatchSizeValue').textContent = e.target.value;
});

document.getElementById('nlmHSlider').addEventListener('input', function(e) {
  document.getElementById('nlmHValue').textContent = e.target.value;
});

// Mostrar la imagen de ejemplo aunque OpenCV.js tarde en cargar
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', previewDefaultImage);
} else {
  previewDefaultImage();
}

// Limpiar memoria al salir
window.addEventListener('beforeunload', function() {
  if (originalMat && !originalMat.isDeleted()) originalMat.delete();
  if (noisyMat && !noisyMat.isDeleted()) noisyMat.delete();
  if (meanFiltered && !meanFiltered.isDeleted()) meanFiltered.delete();
  if (nlmFiltered && !nlmFiltered.isDeleted()) nlmFiltered.delete();
  if (medianFiltered && !medianFiltered.isDeleted()) medianFiltered.delete();
  if (nlmMedianFiltered && !nlmMedianFiltered.isDeleted()) nlmMedianFiltered.delete();
});
</script>

## Implementación de los filtros

### Filtro de media (box filter)

El filtro de media es el más simple: reemplaza cada píxel por el promedio de los píxeles en su vecindario definido por un kernel de tamaño `k × k`.

$$I_{\text{mean}}(x,y)=\frac{1}{|\Omega_k(x,y)|}\sum_{(u,v)\in\Omega_k(x,y)} I(u,v),$$

donde $\Omega_k(x,y)$ es la ventana de tamaño $k\times k$ centrada en $(x,y)$ y $\lvert\Omega_k(x,y)\rvert$ su número de píxeles válidos.

```javascript
function meanFilter(src, dst, kernelSize) {
  const halfKernel = Math.floor(kernelSize / 2);
  
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let sum = 0;
      let count = 0;
      
      // Sumar valores en el vecindario
      for (let ky = -halfKernel; ky <= halfKernel; ky++) {
        for (let kx = -halfKernel; kx <= halfKernel; kx++) {
          const ny = y + ky;
          const nx = x + kx;
          
          if (ny >= 0 && ny < rows && nx >= 0 && nx < cols) {
            sum += srcData[(ny * cols + nx) * channels + c];
            count++;
          }
        }
      }
      
      dstData[(y * cols + x) * channels + c] = Math.round(sum / count);
    }
  }
}
```

**Ventajas**: simple y rápido.  
**Desventajas**: borra detalles finos y bordes.

### Filtro de mediana

El filtro de mediana reemplaza cada píxel por la mediana de los valores en su vecindario. Es efectivo contra ruido impulsional.

$$I_{\text{med}}(x,y)=\operatorname{median}\{I(u,v):(u,v)\in\Omega_k(x,y)\}.$$

```javascript
function medianFilter(src, dst, kernelSize) {
  const halfKernel = Math.floor(kernelSize / 2);
  const values = [];
  
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      values.length = 0;
      
      // Recopilar valores del vecindario
      for (let ky = -halfKernel; ky <= halfKernel; ky++) {
        for (let kx = -halfKernel; kx <= halfKernel; kx++) {
          const ny = y + ky;
          const nx = x + kx;
          
          if (ny >= 0 && ny < rows && nx >= 0 && nx < cols) {
            values.push(srcData[(ny * cols + nx) * channels + c]);
          }
        }
      }
      
      // Ordenar y tomar mediana
      values.sort((a, b) => a - b);
      const median = values[Math.floor(values.length / 2)];
      dstData[(y * cols + x) * channels + c] = median;
    }
  }
}
```

**Ventajas**: efectivo contra ruido impulsional, preserva bordes mejor que la media.  
**Desventajas**: más lento que la media (requiere ordenar).

### Filtro de media no local (non-local means)

El filtro de media no local promedia píxeles basándose en la similitud de parches, no solo en la proximidad espacial. Para cada píxel, busca parches similares en una ventana de búsqueda y promedia sus valores centrales con pesos exponenciales.

$$w\big((x,y),(u,v)\big)=\exp\left(-\frac{\|P(x,y)-P(u,v)\|_2^2}{h^2}\right),$$

$$I_{\text{NLM}}(x,y)=\frac{\sum_{(u,v)} w\big((x,y),(u,v)\big)\,I(u,v)}{\sum_{(u,v)} w\big((x,y),(u,v)\big)},$$

donde $P(x,y)$ es el parche centrado en $(x,y)$ y $h$ controla cuánto pesa una diferencia de parche.

```javascript
function nonLocalMeansFilter(src, dst, searchWindow, patchSize, h) {
  const halfSearch = Math.floor(searchWindow / 2);
  const halfPatch = Math.floor(patchSize / 2);
  
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      // Parche central
      let centerPatch = [];
      // ... extraer parche central ...
      
      let weightSum = 0;
      let weightedSum = [0, 0, 0, 0];
      
      // Buscar en ventana de búsqueda
      for (let sy = -halfSearch; sy <= halfSearch; sy++) {
        for (let sx = -halfSearch; sx <= halfSearch; sx++) {
          // Distancia media cuadrática entre parches
          let dist2 = 0;
          for (let i = 0; i < centerPatch.length; i++) {
            const diff = centerPatch[i] - refPatch[i];
            dist2 += diff * diff;
          }
          dist2 /= centerPatch.length;
          
          // Peso exponencial estándar
          const weight = Math.exp(-dist2 / (h * h));
          weightSum += weight;
          
          // Acumular valores ponderados
          weightedSum[c] += srcData[(ny * cols + nx) * channels + c] * weight;
        }
      }
      
      // Normalizar
      dstData[(y * cols + x) * channels + c] = Math.round(weightedSum[c] / weightSum);
    }
  }
}
```

**Ventajas**: muy efectivo contra ruido gaussiano, preserva texturas y detalles.  
**Desventajas**: computacionalmente costoso (O(n²) en el tamaño de la ventana de búsqueda).

### Filtro de mediana no local

Variante adaptativa que combina la robustez de la mediana con la búsqueda no local. Encuentra parches similares y calcula la mediana de sus valores centrales.

$$I_{\text{NLM-med}}(x,y)=\operatorname{median}\left\{I(u,v):\|P(x,y)-P(u,v)\|_2^2<h^2\right\}.$$

```javascript
function nonLocalMedianFilter(src, dst, searchWindow, patchSize, kernelSize, h) {
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      // Encontrar parches similares
      let similarValues = [];
      
      for (let sy = -halfSearch; sy <= halfSearch; sy++) {
        for (let sx = -halfSearch; sx <= halfSearch; sx++) {
          // Calcular distancia media cuadrática entre parches
          let dist2 = 0;
          // ... calcular dist2 / nº de píxeles del parche ...
          
          // Si es similar, incluir en mediana
          if (dist2 < h * h) {
            similarValues.push(srcData[(ny * cols + nx) * channels + c]);
          }
        }
      }
      
      // Calcular mediana de valores similares
      similarValues.sort((a, b) => a - b);
      const median = similarValues[Math.floor(similarValues.length / 2)];
      dstData[(y * cols + x) * channels + c] = median;
    }
  }
}
```

**Ventajas**: combina robustez de mediana con preservación de texturas.  
**Desventajas**: muy costoso computacionalmente.

## Generación de ruido

### Ruido gaussiano

El ruido gaussiano se genera usando la transformada de Box-Muller para producir valores con distribución normal:

$$n\sim\mathcal{N}(0,\sigma^2),\qquad I'(x,y)=\operatorname{clip}\big(I(x,y)+n,0,255\big).$$

```javascript
function addGaussianNoise(src, dst, sigma) {
  for (let i = 0; i < data.length; i += channels) {
    // Generar ruido gaussiano usando Box-Muller transform
    const u1 = Math.random();
    const u2 = Math.random();
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    const noise = z * sigma;
    
    let value = data[i + c] + noise;
    value = Math.max(0, Math.min(255, value)); // Clamp
    data[i + c] = Math.round(value);
  }
}
```

### Ruido impulsional (salt and pepper)

El ruido impulsional reemplaza aleatoriamente píxeles con valores extremos (0 o 255):

$$I'(x,y)=\begin{cases}0 & p<p_s/2,\\255 & p_s/2\le p<p_s,\\I(x,y) & p\ge p_s,\end{cases}$$

donde $p\sim\mathcal{U}(0,1)$ y $p_s$ es la probabilidad de impulso.

```javascript
function addImpulseNoise(src, dst, probability) {
  const prob = probability / 100.0;
  
  for (let i = 0; i < data.length; i += channels) {
    if (Math.random() < prob) {
      const salt = Math.random() < 0.5;
      for (let c = 0; c < channels; c++) {
        if (c === 3) continue; // Skip alpha
        data[i + c] = salt ? 255 : 0;
      }
    }
  }
}
```

## Métricas de calidad

### MSE (Mean Squared Error)

El error cuadrático medio mide la diferencia promedio al cuadrado entre píxeles:

$$MSE = \frac{1}{MN} \sum_{i=0}^{M-1} \sum_{j=0}^{N-1} [I(i,j) - K(i,j)]^2$$

```javascript
function calculateMSE(img1, img2) {
  let sum = 0;
  let count = 0;
  
  for (let i = 0; i < data1.length; i += channels) {
    for (let c = 0; c < channels; c++) {
      if (c === 3) continue; // Skip alpha
      const diff = data1[i + c] - data2[i + c];
      sum += diff * diff;
      count++;
    }
  }
  
  return sum / count;
}
```

### PSNR (Peak Signal-to-Noise Ratio)

El PSNR mide la relación señal-ruido en decibelios. Valores más altos indican mejor calidad:

$$PSNR = 20 \log_{10} \left( \frac{MAX_I}{\sqrt{MSE}} \right)$$

donde $MAX_I$ es el valor máximo de píxel (255 para imágenes de 8 bits).

```javascript
function calculatePSNR(img1, img2) {
  const mse = calculateMSE(img1, img2);
  if (mse === 0 || mse === Infinity) {
    return Infinity;
  }
  const maxPixel = 255.0;
  return 20 * Math.log10(maxPixel / Math.sqrt(mse));
}
```

**Interpretación**:
- PSNR > 30 dB: buena calidad.
- PSNR 20-30 dB: calidad aceptable.
- PSNR < 20 dB: calidad pobre.

## Resultados y conclusiones

### Comportamiento con ruido gaussiano

- **Filtro de media**: efectivo pero borra detalles.
- **Filtro de media no local**: el mejor PSNR en la demo, preserva texturas.
- **Filtro de mediana**: no es el filtro teórico para ruido gaussiano, pero al conservar bordes puede superar a la media en PSNR.
- **Filtro de mediana no local**: en la demo queda cerca de la mediana; su ventaja aparece con más textura y más búsqueda, a costa de tiempo.

### Comportamiento con ruido impulsional

- **Filtro de media**: poco efectivo, el ruido se propaga.
- **Filtro de mediana**: muy efectivo, elimina píxeles corruptos.
- **Filtro de media no local**: poco efectivo para impulsos, como era de esperar.
- **Filtro de mediana no local**: muy efectivo; en la demo empata con la mediana y cuesta más.

### Tiempo de ejecución

La demo mide cada filtro con `performance.now()` y muestra el tiempo en la tabla. En una imagen de 160×160 con los valores por defecto (búsqueda 15, parche 3, h 10), la media tarda del orden de 15 ms, la mediana 0,2 s, la media no local 0,4 s y la mediana no local 0,5 s. En 480×360 el total ronda los 6 s. Por eso las imágenes grandes se reducen a 480 px de lado: sin esa reducción, la media no local y la mediana no local pueden bloquear el navegador durante minutos.

### Consideraciones computacionales

- **Filtro de media**: O(k²) por píxel, muy rápido.
- **Filtro de mediana**: O(k² log k²) por píxel (ordenamiento), moderado.
- **Filtro de media no local**: O(W²P²) por píxel, muy lento.
- **Filtro de mediana no local**: O(W²P² log W²) por píxel, extremadamente lento.

![Curvas de coste computacional de los cuatro filtros](https://raw.githubusercontent.com/agarnung/computervisionmiscellaneous/main/2026-12-06-simple-noise-filters/results/computational_cost.svg)

Las curvas son logarítmicas: una diferencia visual de una unidad equivale a 10× de coste. Con P=3, al crecer N la media no local cuesta unas 9 veces más que la media y la mediana no local unas 9·log₂(N²) veces más. No es una medición de tiempo: es el orden de operaciones por píxel.

Lo más curioso del gráfico es el cruce entre **mediana** y **media no local**. La mediana crece como $N^2\log N^2$ y la media no local como $P^2N^2$. Con $P=3$, $P^2=9$; mientras $\log_2(N^2)<9$ (es decir, $N<2^{4.5}\approx22.6$), la media no local es más cara; a partir de ahí, la mediana la supera. No se alternan: se cruzan una vez y la mediana se queda por encima. La **mediana no local** es exactamente $P^2$ veces la mediana con la misma $N$, así que en escala logarítmica van paralelas y no se cruzan. Frente a la media no local, la mediana no local va siempre por encima en este rango ($N\ge3$), porque su factor extra es $\log_2(N^2)>1$; no vuelve a cruzar.

Donde:
- `k`: tamaño del kernel.
- `W`: tamaño de la ventana de búsqueda.
- `P`: tamaño del parche.

El <a href="https://github.com/agarnung/computervisionmiscellaneous/blob/main/2026-12-06-simple-noise-filters/simple_noise_filters.py"><u>script de Python</u></a> genera una imagen sintética, aplica ruido gaussiano e impulsional, ejecuta los cuatro filtros y guarda las figuras y la tabla de MSE y PSNR en `results/`. El código y los resultados también están en <a href="https://github.com/agarnung/computervisionmiscellaneous/tree/main/2026-12-06-simple-noise-filters"><u>computerVisionMiscellaneous</u></a>.

## Resultados de referencia

Las siguientes figuras las genera el script de Python con una imagen sintética. Sirven para comprobar que el script y la demo del navegador miden lo mismo: PSNR y MSE sobre la imagen original.

![Resultados con ruido gaussiano](https://raw.githubusercontent.com/agarnung/computervisionmiscellaneous/main/2026-12-06-simple-noise-filters/results/gaussian_results.png)

![Resultados con ruido impulsional](https://raw.githubusercontent.com/agarnung/computervisionmiscellaneous/main/2026-12-06-simple-noise-filters/results/impulse_results.png)

## Filtros futuros y más avanzados

La demo se queda en cuatro filtros clásicos. Estos son los siguientes escalones, con el paper original para quien quiera implementarlos o compararlos. No están implementados aquí y no se han medido en esta demo.

| Filtro | Paper original | Qué añade |
|---|---|---|
| **Difusión anisotrópica** | Perona & Malik (1990), [DOI](https://doi.org/10.1109/34.56205) | Difunde más donde el gradiente es pequeño y menos en los bordes; conserva estructura sin promediar a ciegas. |
| **ROF / TV** | Rudin, Osher & Fatemi (1992), [DOI](https://doi.org/10.1016/0167-2789(92)90242-F) | Modelo variacional con fidelidad L2 y norma total variation; base de Split Bregman. |
| **TGV** | Bredies, Kunisch & Pock (2010), [DOI](https://doi.org/10.1137/090769521) | Total Generalized Variation de orden superior; reduce el escalonado del TV puro en rampas y superficies suaves. |
| **BM3D** | Dabov et al. (2007), [DOI](https://doi.org/10.1109/TIP.2007.901238) | Agrupa parches similares en 3D y aplica transformada + umbral; referencia clásica de denoising. |
| **Non-local means original** | Buades, Coll & Morel (2005), [DOI](https://doi.org/10.1109/CVPR.2005.38) | Paper original del NLM que aquí se implementa de forma simplificada. |
| **Bilateral** | Tomasi & Manduchi (1998), [DOI](https://doi.org/10.1109/ICCV.1998.710815) | Pondera por distancia espacial y por diferencia de intensidad; conserva bordes con una sola pasada. |
| **Wavelet shrinkage** | Donoho & Johnstone (1994), [DOI](https://doi.org/10.1093/biomet/81.3.425) | Umbraliza coeficientes wavelet; rápido y muy eficaz para ruido gaussiano. |
| **K-SVD** | Elad & Aharon (2006), [DOI](https://doi.org/10.1109/TSP.2006.881199) | Aprende un diccionario disperso; puente entre denoising clásico y modelos de representación. |
| **DnCNN** | Zhang et al. (2017), [DOI](https://doi.org/10.1109/TIP.2017.2662206) | CNN residual para denoising; aprende el ruido en vez de la imagen limpia. |
| **FFDNet** | Zhang, Zuo & Zhang (2018), [DOI](https://doi.org/10.1109/TIP.2018.2839891) | CNN más rápida y flexible que DnCNN; acepta un mapa de ruido como entrada. |
| **Deep Image Prior** | Ulyanov, Vedaldi & Lempitsky (2018), [paper](https://openaccess.thecvf.com/content_cvpr_2018/html/Ulyanov_Deep_Image_Prior_CVPR_2018_paper.html) | La propia arquitectura actúa como prior; no necesita entrenamiento supervisado para denoising. |
| **Plug-and-Play ADMM** | Venkatakrishnan, Bouman & Wohlberg (2013), [DOI](https://doi.org/10.1109/GlobalSIP.2013.6737048) | Combina un prior de denoising arbitrario con un solver de reconstrucción; generaliza Split Bregman. |

## Referencias

- [Non-local means denoising](https://en.wikipedia.org/wiki/Non-local_means).
- [Median filter](https://en.wikipedia.org/wiki/Median_filter).
- [PSNR and image quality](https://en.wikipedia.org/wiki/Peak_signal-to-noise_ratio).
- [OpenCV.js documentation](https://docs.opencv.org/4.8.0/d5/d10/tutorial_js_root.html).

