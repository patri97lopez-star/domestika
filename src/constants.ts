/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MatrixRow, TradeOff } from "./types";

export const INITIAL_CRITERIA: MatrixRow[] = [
  {
    id: "1",
    name: "Rapidez de Implementación",
    description: "Tiempo necesario para tener el flujo lead -> CRM funcionando.",
    weight: 9,
    make: 5,
    n8n: 3,
  },
  {
    id: "2",
    name: "Flexibilidad y Control",
    description: "Capacidad de personalizar nodos y auto-hospedar.",
    weight: 7,
    make: 3,
    n8n: 5,
  },
  {
    id: "3",
    name: "Coste (Escalabilidad)",
    description: "Coste por operación a medida que crece el volumen de leads.",
    weight: 8,
    make: 3,
    n8n: 5,
  },
  {
    id: "4",
    name: "Facilidad de Uso (No-Code)",
    description: "Curva de aprendizaje para el equipo de Domestika.",
    weight: 6,
    make: 5,
    n8n: 3,
  },
  {
    id: "5",
    name: "Ecosistema de Integraciones",
    description: "Disponibilidad de conectores nativos para CRM y Email.",
    weight: 8,
    make: 5,
    n8n: 4,
  },
];

export const INITIAL_TRADE_OFFS: TradeOff[] = [
  {
    id: "t1",
    sacrifice: "Menos flexibilidad técnica (Make)",
    gain: "Velocidad de salida al mercado (Time-to-market)",
  },
  {
    id: "t2",
    sacrifice: "Dependencia de plataforma SaaS (Make)",
    gain: "Cero mantenimiento de infraestructura",
  },
  {
    id: "t3",
    sacrifice: "Coste por operación más alto (Make)",
    gain: "Interfaz visual más intuitiva para el equipo",
  },
];

export const INITIAL_DEFENSE = `Dirección, tras analizar el flujo de Domestika (Lead -> CRM -> Email -> Tarea), mi recomendación es optar por Make. 

Aunque n8n ofrece una flexibilidad técnica superior y un ahorro de costes a largo plazo mediante el auto-hospedaje, la prioridad actual de Domestika es la agilidad. Make nos permite desplegar esta automatización en horas, no días, con una curva de aprendizaje mínima para el equipo. 

Aceptamos un coste operativo ligeramente mayor a cambio de una fiabilidad inmediata y un ecosistema de integraciones más robusto para nuestro CRM actual. Es la decisión que maximiza el retorno de inversión en el menor tiempo posible.`;

export const INITIAL_EMAIL = `Asunto: ¡Bienvenido a la comunidad de Domestika! 🎨

Hola [Nombre del Lead],

¡Es un placer saludarte! Hemos recibido tu interés en nuestros cursos y queremos darte la bienvenida oficial a Domestika, la mayor comunidad creativa.

En Domestika, creemos que todos tenemos un potencial creativo esperando a ser explorado. Ya sea que quieras aprender ilustración, marketing digital, diseño de interiores o fotografía, estás en el lugar correcto para aprender de los mejores expertos del mundo.

¿Qué sigue ahora?
Uno de nuestros asesores se pondrá en contacto contigo muy pronto para ayudarte a encontrar el itinerario formativo que mejor se adapte a tus objetivos.

Mientras tanto, te invitamos a explorar nuestro catálogo y dejarte inspirar.

¡Nos vemos en los cursos!

El equipo de Domestika`;
