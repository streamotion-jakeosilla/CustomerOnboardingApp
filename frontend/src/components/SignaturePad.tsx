import { useEffect, useRef } from "react";
import styled from "styled-components";

interface SignaturePadProps {
  value?: string;
  onChange?: (dataUrl: string) => void;
}

const SignaturePadContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Label = styled.label`
  font-weight: 500;
`;

const Canvas = styled.canvas`
  border: 1px solid var(--border);
  border-radius: 10px;
  width: 100%;
  max-width: 100%;
  touch-action: none;
`;

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
`;

const ClearButton = styled.button`
  cursor: pointer;
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 10px 14px;
  font-weight: 600;
  background: rgba(220, 38, 38, 0.08);
  color: var(--danger);

  &:hover {
    background: rgba(220, 38, 38, 0.15);
  }
`;

export function SignaturePad({ value, onChange }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.lineWidth = 2;
    ctx.strokeStyle = "#333";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Render initial image if value is provided.
    if (value) {
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      };
      img.src = value;
    }
  }, [value]);

  const getPointerPosition = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'clientX' in event ? event.clientX : event.touches?.[0]?.clientX;
    const clientY = 'clientY' in event ? event.clientY : event.touches?.[0]?.clientY;

    if (clientX == null || clientY == null) return null;

    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const startDrawing = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    event.preventDefault();
    const point = getPointerPosition(event);
    if (!point) return;

    isDrawingRef.current = true;
    lastPointRef.current = point;
  };

  const stopDrawing = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    saveSignature();
  };

  const draw = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;

    const point = getPointerPosition(event);
    if (!point) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();

    lastPointRef.current = point;
  };

  const saveSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL("image/png");
    onChange?.(dataUrl);
  };

  const clear = () => {
    const ctx = canvasRef.current?.getContext("2d");
    const canvas = canvasRef.current;

    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    onChange?.("");
  };

  return (
    <SignaturePadContainer>
      <Label htmlFor="signature-canvas">Signature</Label>
      <Canvas
        id="signature-canvas"
        aria-label="Signature"
        ref={canvasRef}
        width={480}
        height={160}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
      />
      <Actions>
        <ClearButton type="button" onClick={clear}>
          Clear
        </ClearButton>
      </Actions>
    </SignaturePadContainer>
  );
}
