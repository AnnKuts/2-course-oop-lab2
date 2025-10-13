import { Shape } from '../shapes/Shape';
import { Editor } from './Editor';

export abstract class ShapeEditor extends Editor {
  protected shapes: (Shape | null)[];
  protected startX: number = 0;
  protected startY: number = 0;
  protected currentX: number = 0;
  protected currentY: number = 0;
  protected isDrawing: boolean = false;

  constructor(shapes: (Shape | null)[]) {
    super();
    this.shapes = shapes;
  }

  onLBDown(x: number, y: number): void {
    this.startX = x;
    this.startY = y;
    this.currentX = x;
    this.currentY = y;
    this.isDrawing = true;
  }

  onLBUp(x: number, y: number): void {
    this.isDrawing = false;
  }

  onMouseMove(x: number, y: number): void {
    if (this.isDrawing) {
      this.currentX = x;
      this.currentY = y;
    }
  }

  onPaint(ctx: CanvasRenderingContext2D): void {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    for (const shape of this.shapes) {
      if (shape === null) break;
      shape.show(ctx);
    }
  }

  protected addShape(shape: Shape): void {
    for (let i = 0; i < this.shapes.length; i++) {
      if (this.shapes[i] === null) {
        this.shapes[i] = shape;
        break;
      }
    }
  }

  drawRubberBand(ctx: CanvasRenderingContext2D): void {
    if (!this.isDrawing) return;
    
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
  }
}
