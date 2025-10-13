import { ShapeEditor } from './ShapeEditor';
import { EllipseShape } from '../shapes/EllipseShape';

export class EllipseEditor extends ShapeEditor {
  onLBUp(x: number, y: number): void {
    super.onLBUp(x, y);
    const ellipse = new EllipseShape();
    ellipse.set(this.startX, this.startY, x, y);
    this.addShape(ellipse);
  }

  drawRubberBand(ctx: CanvasRenderingContext2D): void {
    if (!this.isDrawing) return;
    
    super.drawRubberBand(ctx);
    
    const x = Math.min(this.startX, this.currentX);
    const y = Math.min(this.startY, this.currentY);
    const width = Math.abs(this.currentX - this.startX);
    const height = Math.abs(this.currentY - this.startY);
    
    ctx.beginPath();
    ctx.ellipse(
      x + width / 2,
      y + height / 2,
      width / 2,
      height / 2,
      0,
      0,
      Math.PI * 2
    );
    ctx.stroke();
    ctx.setLineDash([]);
  }
}
