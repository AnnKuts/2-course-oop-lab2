import { ShapeEditor } from './ShapeEditor';
import { RectShape } from '../shapes/RectShape';

export class RectEditor extends ShapeEditor {
  onLBUp(x: number, y: number): void {
    super.onLBUp(x, y);
    const rect = new RectShape();
    rect.set(this.startX, this.startY, x, y);
    this.addShape(rect);
  }

  drawRubberBand(ctx: CanvasRenderingContext2D): void {
    if (!this.isDrawing) return;
    
    super.drawRubberBand(ctx);
    
    const width = Math.abs(this.currentX - this.startX) * 2;
    const height = Math.abs(this.currentY - this.startY) * 2;
    const x = this.startX - width / 2;
    const y = this.startY - height / 2;
    
    ctx.strokeRect(x, y, width, height);
    ctx.setLineDash([]);
  }
}
