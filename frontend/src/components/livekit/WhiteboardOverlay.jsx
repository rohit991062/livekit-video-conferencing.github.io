import { useEffect, useRef, useState } from "react";

export default function WhiteboardOverlay({ onClose, previewTrack }) {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const previewRef = useRef(null);

  const [tool, setTool] = useState("pen");
  const [penColor, setPenColor] = useState("#000000");
  const [penSize, setPenSize] = useState(3);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const ctx = canvas.getContext("2d");
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctxRef.current = ctx;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  useEffect(() => {
    if (previewRef.current && previewTrack) {
      try {
        previewTrack.attach(previewRef.current);
      } catch (err) {
        console.warn("Preview attach failed:", err);
      }
    }
    return () => {
      if (previewRef.current && previewTrack) {
        try {
          previewTrack.detach(previewRef.current);
        } catch (err) {
          console.warn("Preview detach failed:", err);
        }
      }
    };
  }, [previewTrack]);

  const getPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    if (e.touches) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    } else {
      return {
        x: e.nativeEvent.offsetX,
        y: e.nativeEvent.offsetY,
      };
    }
  };

  const startDrawing = (e) => {
    const { x, y } = getPos(e);
    ctxRef.current.beginPath();
    ctxRef.current.moveTo(x, y);
    ctxRef.current.strokeStyle = tool === "pen" ? penColor : "#ffffff";
    ctxRef.current.lineWidth = penSize;
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const { x, y } = getPos(e);
    ctxRef.current.lineTo(x, y);
    ctxRef.current.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    ctxRef.current.closePath();
  };

  const clearCanvas = () => {
    ctxRef.current.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  const presetColors = ["#000000", "#FF0000", "#00FF00", "#0000FF", "#FFA500", "#800080"];

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50 p-4">
      <div className="relative bg-gray-100 rounded-xl shadow-2xl p-4 flex flex-col md:flex-row gap-6 w-full max-w-screen-lg">
        {/* Whiteboard */}
        <div className="flex flex-col flex-1">
          <div className="relative w-full h-[60vh] md:h-[70vh]">
            <canvas
              ref={canvasRef}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              className="w-full h-full border border-gray-400 rounded-lg bg-white touch-none"
            />
          </div>

          <div className="flex flex-wrap gap-2 mt-4 items-center">
            <button
              onClick={() => setTool("pen")}
              className={`px-3 py-1 rounded ${tool === "pen" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
            >
              Pen
            </button>
            <button
              onClick={() => setTool("eraser")}
              className={`px-3 py-1 rounded ${tool === "eraser" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
            >
              Eraser
            </button>

            {presetColors.map((color) => (
              <button
                key={color}
                onClick={() => setPenColor(color)}
                className="w-6 h-6 rounded-full border-2"
                style={{ backgroundColor: color, borderColor: penColor === color ? "black" : "transparent" }}
              />
            ))}

            <input type="color" value={penColor} onChange={(e) => setPenColor(e.target.value)} />
            <input
              type="range"
              min="1"
              max="20"
              value={penSize}
              onChange={(e) => setPenSize(Number(e.target.value))}
              className="w-24"
            />
            <button onClick={clearCanvas} className="px-3 py-1 bg-red-500 text-white rounded">
              Clear
            </button>
          </div>
        </div>

        {/* Preview */}
        <div className="flex flex-col items-center w-full md:w-48">
          {previewTrack ? (
            <video ref={previewRef} autoPlay muted className="w-full h-32 rounded border border-gray-400 shadow" />
          ) : (
            <div className="w-full h-32 flex items-center justify-center text-gray-500 border rounded bg-white">
              No Preview
            </div>
          )}
          <span className="mt-2 text-sm text-gray-700">Preview</span>
        </div>

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
}