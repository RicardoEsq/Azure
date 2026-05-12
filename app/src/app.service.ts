import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Hello World - Glassmorphism</title>
        <style>
          :root {
            --blue-50: #e5f3ff;
            --blue-100: #cde2ff;
            --blue-200: #9ac2ff;
            --blue-300: #64a0ff;
            --blue-400: #3884fe;
            --blue-500: #1d72fe;
            --blue-600: #0063ff;
            --blue-700: #0058e4;
            --blue-800: #004ecd;
            --blue-900: #0043b5;
          }

          body {
            margin: 0;
            padding: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background: linear-gradient(135deg, var(--blue-200) 0%, var(--blue-500) 50%, var(--blue-800) 100%);
            font-family: 'Inter', -apple-system, sans-serif;
            overflow: hidden;
            position: relative;
          }

          /* Elementos decorativos de fondo para resaltar el efecto glass */
          .bg-circle {
            position: absolute;
            border-radius: 50%;
            filter: blur(60px);
            z-index: -1;
            opacity: 0.6;
          }
          .circle-1 { width: 300px; height: 300px; background: var(--blue-100); top: -100px; right: -50px; }
          .circle-2 { width: 400px; height: 400px; background: var(--blue-400); bottom: -150px; left: -100px; }

          .card {
            background: rgba(255, 255, 255, 0.15);
            backdrop-filter: blur(16px) saturate(180%);
            -webkit-backdrop-filter: blur(16px) saturate(180%);
            padding: 4rem 3.5rem;
            border-radius: 32px;
            border: 1px solid rgba(255, 255, 255, 0.25);
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
            text-align: center;
            max-width: 420px;
            width: 90%;
            color: white;
            animation: fadeIn 0.8s ease-out;
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          h1 {
            margin: 0 0 0.75rem;
            font-size: 2.25rem;
            font-weight: 800;
            letter-spacing: -0.03em;
            color: white;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }

          p {
            margin: 0;
            color: var(--blue-50);
            font-size: 1.2rem;
            font-weight: 400;
            opacity: 0.9;
          }

          .badge {
            display: inline-block;
            margin-top: 2rem;
            padding: 0.6rem 1.2rem;
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(4px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: white;
            border-radius: 99px;
            font-size: 0.85rem;
            font-weight: 600;
            letter-spacing: 0.05em;
            text-transform: uppercase;
          }
        </style>
      </head>
      <body>
        <div class="bg-circle circle-1"></div>
        <div class="bg-circle circle-2"></div>
        
        <div class="card">
          <h1>Hello World!</h1>
          <p>Homework 3 • By Ricardo Esquivel Palacios</p>
          <div class="badge">Azure Cloud Infrastructure</div>
        </div>
      </body>
      </html>
    `;
  }
}
