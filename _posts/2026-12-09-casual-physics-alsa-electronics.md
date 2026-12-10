---
title: "Casual Physics - electrónica de a bordo en un autocar de ALSA"
tags: [physics, electronics]
style: fill
color: danger
image: assets/blog_images/2026-12-09-casual-physics-alsa-electronics/header.jpg
description: Qué hay dentro de un bus de ALSA para que podamos cargar nuestros dispositivos electrónicos, cómo funciona y varias cuestiones más.
---

## Introducción

Un autocar de largo recorrido como los de ALSA es una instalación eléctrica móvil. La red principal trabaja a 24 V de [corriente continua](https://en.wikipedia.org/wiki/Direct_current). El banco de arranque alimenta el [motor de arranque](https://en.wikipedia.org/wiki/Starter_%28engine%29) y los sistemas vitales. El banco de servicio alimenta la iluminación, las pantallas, los [inversores](https://en.wikipedia.org/wiki/Power_inverter) y los [puertos USB](https://en.wikipedia.org/wiki/USB) de cada asiento. Los alternadores alimentan el aire acondicionado y la electrónica del vehículo. El sistema se entiende mejor al ver cómo se genera, se almacena y se reparte esa energía sin comprometer el arranque. Las cifras que aparecen son orientativas y cambian según el modelo y el equipamiento del vehículo. Los circuitos son simplificaciones didácticas y no incluyen resistencias de cable, protecciones reales ni todos los consumos del vehículo.

Este recorrido va del banco de baterías a la toma de 230 V, pasa por los [convertidores buck](https://en.wikipedia.org/wiki/Buck_converter) de los USB y termina en los [relés](https://en.wikipedia.org/wiki/Relay) que deciden cuándo hay cabina y cuándo no. Todos los circuitos de la entrada usan la misma librería, Falstad CircuitJS, un simulador web pensado para electrónica que se puede incrustar en un `iframe` y manipular dentro de la página.

## La red de 24 V: dos baterías en serie

La base del sistema son dos baterías de 12 V [conectadas en serie](https://en.wikipedia.org/wiki/Series_and_parallel_circuits). El borne positivo de una se une al negativo de la otra, y el conjunto entrega 24 V nominales. Las capacidades habituales van de 180 Ah a 240 Ah por batería, con química de [plomo-ácido](https://en.wikipedia.org/wiki/Lead%E2%80%93acid_battery), [AGM](https://en.wikipedia.org/wiki/Absorbent_glass_mat) o [gel](https://en.wikipedia.org/wiki/Gel_battery).

La tensión se suma y la capacidad se mantiene.

$$V_{total} = V_1 + V_2 = 12\ V + 12\ V = 24\ V$$

La energía almacenada se obtiene multiplicando tensión por capacidad.

$$E = V \cdot C = 24\ V \cdot 220\ Ah = 5.28\ kWh$$

¿Por qué 24 V y no 12 V? Los motores diésel de gran cilindrada necesitan un [motor de arranque](https://en.wikipedia.org/wiki/Starter_%28engine%29) potente. Para una misma potencia, duplicar la tensión reduce la corriente a la mitad.

$$P = V \cdot I \quad \Rightarrow \quad I = \frac{P}{V}$$

Un arranque de 5 kW exige unos 417 A a 12 V, pero solo unos 208 A a 24 V. La corriente más baja permite usar cables de [cobre](https://en.wikipedia.org/wiki/Copper) menos gruesos a lo largo de los 12 a 15 metros del vehículo, con menos peso, menos [caída de tensión](https://en.wikipedia.org/wiki/Voltage_drop) y menos coste.

El circuito siguiente muestra las dos baterías en serie, el relé de encendido y dos cargas. Al pulsar el interruptor dentro del simulador se ve circular la corriente por ambas ramas.

{% include demo.html id="alsa-arquitectura" %}


## Los alternadores y la tensión de carga

Cuando el motor arranca, una o dos correas mueven [alternadores](https://en.wikipedia.org/wiki/Alternator) [trifásicos](https://en.wikipedia.org/wiki/Three-phase_electric_power) de gran amperaje, normalmente entre 140 A y 250 A cada uno. El alternador [rectifica](https://en.wikipedia.org/wiki/Rectifier) su [corriente alterna](https://en.wikipedia.org/wiki/Alternating_current) interna y eleva la tensión de la red hasta unos 27.5 V a 28.5 V.

Esa tensión es superior a los 24 V nominales porque la corriente solo entra en la batería si hay [diferencia de potencial](https://en.wikipedia.org/wiki/Voltage). La diferencia empuja la carga hacia el banco y, al mismo tiempo, alimenta el aire acondicionado, la iluminación y la electrónica.

La potencia disponible se calcula con la misma relación.

$$P_{alt} = V_{carga} \cdot I_{alt}$$

Con dos alternadores de 200 A a 28 V se obtienen unos 11.2 kW de generación. Esa cifra no se destina entera a los enchufes, porque el aire acondicionado y los sistemas del vehículo se llevan una parte importante.

El circuito siguiente representa el alternador con una fuente alterna, un puente de cuatro diodos, un condensador de filtro y una carga. Es el mismo esquema que usa Falstad para explicar la rectificación de onda completa.

{% include demo.html id="alsa-alternador" %}


## Separación de circuitos: arranque y servicio

Los dos bancos no se conectan de forma permanente. Un [separador de baterías](https://en.wikipedia.org/wiki/Battery_isolator) o un [relé inteligente](https://en.wikipedia.org/wiki/Relay) decide cuándo se unen y cuándo se aíslan. Con el motor en marcha, el separador permite que el alternador cargue el banco de arranque y el de servicio. Con el motor parado, los aísla para que las cargas de cabina no agoten la reserva destinada a arrancar.

El banco de arranque alimenta el motor de arranque y los sistemas vitales. El banco de servicio alimenta inversores, USB, pantallas, [Wi-Fi](https://en.wikipedia.org/wiki/Wi-Fi) e iluminación. La separación evita que un viaje con muchos dispositivos conectados deje el autocar sin capacidad de arranque.

El circuito siguiente muestra los dos bancos y el separador. Al abrir el interruptor del separador se ve cómo el banco de servicio deja de compartir la carga con el de arranque.

{% include demo.html id="alsa-separacion" %}


## Enchufes de 230 V: inversores y protecciones

Para las tomas domésticas, el autocar integra [inversores DC/AC](https://en.wikipedia.org/wiki/Power_inverter). El inversor convierte los 24 V CC en 230 V CA a 50 Hz. En vehículos de pasajeros modernos se usan inversores de [onda sinusoidal pura](https://en.wikipedia.org/wiki/Sine_wave), o modificada de alta calidad, para evitar interferencias electromagnéticas y daños en las [fuentes conmutadas](https://en.wikipedia.org/wiki/Switched-mode_power_supply) de portátiles y móviles.

La línea de cada asiento está limitada por [magnetotérmicos](https://en.wikipedia.org/wiki/Circuit_breaker), [diferenciales](https://en.wikipedia.org/wiki/Residual-current_device) y [fusibles térmicos](https://en.wikipedia.org/wiki/Fuse_%28electrical%29). El consumo suele quedarse entre 60 W y 100 W por asiento, suficiente para un portátil pero incapaz de mover un secador resistivo de 1500 W.

La corriente de entrada al inversor no es la misma que la de salida.

$$I_{DC} = \frac{P_{AC}}{\eta \cdot V_{DC}}$$

Con 80 W de salida, un rendimiento del 90 % y 24 V de entrada, el inversor pide unos 3.7 A. A 230 V, esos mismos 80 W son solo 0.35 A. La diferencia explica por qué el cableado de 24 V es más grueso y por qué la protección de cada toma se coordina con la corriente de entrada, no con la de salida.

El circuito siguiente es un puente en H con cuatro interruptores y una carga. Con dos interruptores cerrados, la corriente atraviesa la carga en un sentido. Al conmutar los otros dos, la corriente se invierte. Es la base de un inversor de onda cuadrada.

{% include demo.html id="alsa-inversor" %}


## Puertos USB: convertidores buck y carga dedicada

Los puertos USB no pasan por el inversor de 230 V. Se conectan a la red de 24 V CC mediante reguladores reductores [DC-DC](https://en.wikipedia.org/wiki/DC-to-DC_converter) que bajan la tensión a 5 V, o a 9 V y 12 V si integran [Power Delivery](https://en.wikipedia.org/wiki/USB_Power_Delivery) o [Quick Charge](https://en.wikipedia.org/wiki/Quick_Charge). Evitar el paso por 230 V elimina una conversión y sus pérdidas.

En un convertidor buck ideal, la tensión de salida depende del ciclo de trabajo.

$$V_{out} = D \cdot V_{in}$$

Para pasar de 24 V a 5 V, el ciclo de trabajo ronda el 21 %. En la práctica hay pérdidas, conmutación y caídas en los semiconductores, así que el rendimiento se queda por debajo del ideal.

Los módulos USB estándar de los respaldos entregan entre 1 A y 2.4 A, es decir, de 5 W a 12 W.

$$P_{USB} = V_{USB} \cdot I_{USB} = 5\ V \cdot 2.4\ A = 12\ W$$

Eso explica por qué un móvil moderno con la pantalla encendida carga despacio o apenas mantiene el porcentaje. Con 5 W, un móvil de 4000 mAh tarda varias horas. Con 12 W, el tiempo baja a algo más de hora y media.

Por normativa de ciberseguridad en transporte público, los pines centrales de datos D+ y D- suelen estar cortocircuitados entre sí en modo carga dedicada [DCP](https://en.wikipedia.org/wiki/USB_hardware), o desconectados físicamente. Así se impide la transferencia de datos y el llamado [juice jacking](https://en.wikipedia.org/wiki/Juice_jacking).

El circuito siguiente es un convertidor buck. El interruptor representa la conmutación, el diodo es la rueda libre, y la inductancia y el condensador filtran la tensión antes de la carga. Al abrir y cerrar el interruptor se ve cómo la corriente circula y cómo el diodo la recircula.

{% include demo.html id="alsa-buck" %}

> [!NOTE]
> En el simulador hay una resistencia de 39 Ω en serie con la entrada. No forma parte de un buck ideal, sino que está para limitar la corriente y evitar que Falstad marque cortocircuito. Por eso la salida ronda los 4.9 V y no los 5 V exactos.

## Gestión de energía: relé D+ y corte por baja tensión

El sistema no está activo todo el tiempo. Un [relé](https://en.wikipedia.org/wiki/Relay) controlado por la señal D+ o IGN cierra la alimentación de cabina solo cuando el motor está en marcha y el alternador está generando carga. Si el autocar está parado en una estación, el relé desconecta inversores y puertos USB para no descargar el banco de arranque.

Además del relé, hay una desconexión por [baja tensión](https://en.wikipedia.org/wiki/Low_voltage). Si la tensión de las [baterías auxiliares](https://en.wikipedia.org/wiki/Automotive_battery) cae por debajo de un umbral crítico, alrededor de 22 V a 23 V en un sistema de 24 V, la centralita corta la alimentación de cabina y prioriza los sistemas vitales del vehículo.

El rearme no es instantáneo. Hace falta que la tensión vuelva a subir por encima de 24 V para que la cabina se active otra vez. Esa [histéresis](https://en.wikipedia.org/wiki/Hysteresis) evita que el sistema oscile entre corte y conexión cuando la batería está justo en el umbral.

El circuito siguiente muestra la fuente de 24 V, el relé de cabina y la carga. Al abrir el interruptor se corta la alimentación de los accesorios y se mantiene la reserva para el arranque.

{% include demo.html id="alsa-gestion" %}

