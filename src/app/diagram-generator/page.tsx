'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';

// Define the shape type
type Shape = {
  type: 'line' | 'rectangle' | 'circle' | 'text';
  x: number;
  y: number;
  x2?: number;
  y2?: number;
  width?: number;
  height?: number;
  radius?: number;
  text?: string;
  color: string;
};

// Define the tool type
type Tool = 'select' | 'line' | 'rectangle' | 'circle' | 'text';

const DiagramGeneratorPage: React.FC = () => {
  // State for the active tool and color
  const [activeTool, setActiveTool] = useState<Tool>('line');
  const [lineColor, setLineColor] = useState<string>('#0d6efd'); // A nice blue shade
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [shapes, setShapes] = useState<Shape[]>([]);

  // Refs for the canvas and the drawing context
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);

  // Ref to hold the starting position for drawing
  const startPosRef = useRef<{ x: number; y: number } | null>(null);

  // Function to redraw the entire canvas
  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    // Clear the canvas
    context.clearRect(0, 0, canvas.width, canvas.height);

    // Draw all stored shapes
    shapes.forEach(shape => {
      context.beginPath();
      context.strokeStyle = shape.color;
      context.fillStyle = shape.color;
      context.lineWidth = 2;

      switch (shape.type) {
        case 'line':
          if (shape.x2 && shape.y2) {
            context.moveTo(shape.x, shape.y);
            context.lineTo(shape.x2, shape.y2);
            context.stroke();
          }
          break;
        case 'rectangle':
          if (shape.width && shape.height) {
            context.strokeRect(shape.x, shape.y, shape.width, shape.height);
          }
          break;
        case 'circle':
          if (shape.radius) {
            context.arc(shape.x, shape.y, shape.radius, 0, 2 * Math.PI);
            context.stroke();
          }
          break;
        case 'text':
          if (shape.text) {
            context.font = '16px Inter, sans-serif';
            context.fillText(shape.text, shape.x, shape.y);
          }
          break;
        default:
          break;
      }
    });
  }, [shapes]);

  // Handle initial setup and resizing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;
    contextRef.current = context;

    // Set initial canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth * 0.8;
      canvas.height = window.innerHeight * 0.6;
      redrawCanvas();
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    redrawCanvas();

    return () => window.removeEventListener('resize', resizeCanvas);
  }, [redrawCanvas]);

  // Update canvas when shapes change
  useEffect(() => {
    redrawCanvas();
  }, [shapes, redrawCanvas]);

  // Mouse event handlers
  const startDrawing = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = (event as React.MouseEvent).clientX - rect.left;
    const y = (event as React.MouseEvent).clientY - rect.top;

    if (activeTool !== 'text') {
      setIsDrawing(true);
      startPosRef.current = { x, y };
    }
  };

  const draw = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = contextRef.current;
    if (!context) return;
    const rect = canvas.getBoundingClientRect();
    const x = (event as React.MouseEvent).clientX - rect.left;
    const y = (event as React.MouseEvent).clientY - rect.top;

    context.clearRect(0, 0, canvas.width, canvas.height);
    redrawCanvas();
    context.beginPath();
    context.strokeStyle = lineColor;
    context.lineWidth = 2;

    const startX = startPosRef.current!.x;
    const startY = startPosRef.current!.y;

    switch (activeTool) {
      case 'line':
        context.moveTo(startX, startY);
        context.lineTo(x, y);
        context.stroke();
        break;
      case 'rectangle':
        const width = x - startX;
        const height = y - startY;
        context.strokeRect(startX, startY, width, height);
        break;
      case 'circle':
        const radius = Math.sqrt(Math.pow(x - startX, 2) + Math.pow(y - startY, 2));
        context.arc(startX, startY, radius, 0, 2 * Math.PI);
        context.stroke();
        break;
      default:
        break;
    }
  };

  const endDrawing = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = (event as React.MouseEvent).clientX - rect.left;
    const y = (event as React.MouseEvent).clientY - rect.top;
    const startX = startPosRef.current!.x;
    const startY = startPosRef.current!.y;

    let newShape: Shape | null = null;
    switch (activeTool) {
      case 'line':
        newShape = { type: 'line', x: startX, y: startY, x2: x, y2: y, color: lineColor };
        break;
      case 'rectangle':
        newShape = { type: 'rectangle', x: startX, y: startY, width: x - startX, height: y - startY, color: lineColor };
        break;
      case 'circle':
        const radius = Math.sqrt(Math.pow(x - startX, 2) + Math.pow(y - startY, 2));
        newShape = { type: 'circle', x: startX, y: startY, radius: radius, color: lineColor };
        break;
      default:
        break;
    }

    if (newShape) {
      setShapes(prevShapes => [...prevShapes, newShape!]);
    }
  };

  // Text tool event handler
  const handleTextClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (activeTool !== 'text') return;
    const text = prompt('Enter text for the diagram:');
    if (text) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const newShape: Shape = { type: 'text', x, y, text, color: lineColor };
      setShapes(prevShapes => [...prevShapes, newShape]);
    }
  };

  // Function to download the diagram
  const downloadDiagram = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const image = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = image;
    link.download = 'diagram.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-sky-50 text-gray-800 p-4 font-sans flex flex-col items-center">
      
      {/* Page Header */}
      <header className="w-full max-w-7xl mb-6 text-center">
        <h1 className="text-4xl font-bold text-blue-800 mb-2">Diagram Generator</h1>
        <p className="text-xl text-sky-600">Create, customize, and download your diagrams with ease.</p>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-7xl flex flex-col lg:flex-row gap-6">

        {/* Tool Panel */}
        <aside className="w-full lg:w-1/4 p-4 bg-white rounded-lg shadow-lg border border-sky-200">
          <h2 className="text-2xl font-semibold mb-4 text-blue-700">Drawing Tools</h2>
          <div className="flex flex-wrap gap-3 mb-4">
            <button
              onClick={() => setActiveTool('line')}
              className={`p-3 rounded-lg border-2 transition-all duration-200 ease-in-out ${activeTool === 'line' ? 'bg-sky-400 text-white shadow-md scale-105' : 'bg-sky-100 text-sky-700 hover:bg-sky-200'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 20l1.5-1.5m0 0l2.6-2.6m-2.6 2.6L8 16" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 12L18 6" />
              </svg>
            </button>
            <button
              onClick={() => setActiveTool('rectangle')}
              className={`p-3 rounded-lg border-2 transition-all duration-200 ease-in-out ${activeTool === 'rectangle' ? 'bg-sky-400 text-white shadow-md scale-105' : 'bg-sky-100 text-sky-700 hover:bg-sky-200'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 22h6a2 2 0 002-2V4a2 2 0 00-2-2H9a2 2 0 00-2 2v16a2 2 0 002 2z" />
              </svg>
            </button>
            <button
              onClick={() => setActiveTool('circle')}
              className={`p-3 rounded-lg border-2 transition-all duration-200 ease-in-out ${activeTool === 'circle' ? 'bg-sky-400 text-white shadow-md scale-105' : 'bg-sky-100 text-sky-700 hover:bg-sky-200'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
              </svg>
            </button>
            <button
              onClick={() => setActiveTool('text')}
              className={`p-3 rounded-lg border-2 transition-all duration-200 ease-in-out ${activeTool === 'text' ? 'bg-sky-400 text-white shadow-md scale-105' : 'bg-sky-100 text-sky-700 hover:bg-sky-200'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 12v.01M4 16v.01M4 20v.01M16 12v.01M16 16v.01M16 20v.01M12 4h.01M12 8h.01M12 12h.01M12 16h.01M12 20h.01M8 4h.01M8 8h.01M8 12h.01M8 16h.01M8 20h.01M20 4h.01M20 8h.01M20 12h.01M20 16h.01M20 20h.01M10 14h.01" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a10 10 0 100 20 10 10 0 000-20z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 12h.01" />
              </svg>
              T
            </button>
          </div>
          
          <div className="mb-4">
            <label htmlFor="color-picker" className="block text-sm font-medium text-gray-700">Line Color</label>
            <input
              type="color"
              id="color-picker"
              value={lineColor}
              onChange={(e) => setLineColor(e.target.value)}
              className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm"
            />
          </div>

          <div className="flex flex-col space-y-3">
            <button
              onClick={() => setShapes([])}
              className="p-3 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition-all duration-200 ease-in-out"
            >
              Clear Canvas
            </button>
            <button
              onClick={downloadDiagram}
              className="p-3 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition-all duration-200 ease-in-out"
            >
              Download Diagram
            </button>
          </div>
        </aside>

        {/* Canvas Area */}
        <section className="w-full lg:w-3/4 flex-grow bg-white rounded-lg shadow-lg border border-sky-200">
          <div className="relative p-2">
            <canvas
              ref={canvasRef}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={endDrawing}
              onMouseLeave={endDrawing}
              onClick={handleTextClick}
              className="cursor-crosshair w-full h-full rounded-md bg-gray-50 border-2 border-dashed border-sky-300"
            ></canvas>
          </div>
        </section>

      </main>
    </div>
  );
};

export default DiagramGeneratorPage;
