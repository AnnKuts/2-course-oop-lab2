import {useRef, useEffect, useState, useCallback} from 'react';
import {Shape} from '../shapes/Shape';
import {ShapeEditor} from '../editors/ShapeEditor';
import {PointEditor} from '../editors/PointEditor';
import {LineEditor} from '../editors/LineEditor';
import {RectEditor} from '../editors/RectEditor';
import {EllipseEditor} from '../editors/EllipseEditor';
import MenuBar from './MenuBar';
import Canvas from './Canvas';
import ModalWindow from './ModalWindow';

const GraphicEditor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [shapes] = useState<(Shape | null)[]>(new Array(111).fill(null));
  const [currentEditor, setCurrentEditor] = useState<ShapeEditor | null>(null);
  const [currentTool, setCurrentTool] = useState<string>('Point');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<React.ReactNode>(null);

  useEffect(() => {
    setCurrentEditor(new PointEditor(shapes));
    updateTitle('Point');
  }, [shapes]);

  const updateTitle = (shapeName: string) => {
    document.title = shapeName ? `${shapeName}` : 'GraphicEditor';
    setCurrentTool(shapeName || 'GraphicEditor');
  };

  const getMouseCoordinates = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return {x: 0, y: 0};
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const redraw = useCallback(() => {
    if (!canvasRef.current || !currentEditor) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    currentEditor.onPaint(ctx);
    currentEditor.drawRubberBand(ctx);
  }, [currentEditor]);

  const handleClear = () => {
    shapes.fill(null);
    redraw();
  };

  const handleMouseEvent = useCallback(
    (
      e: React.MouseEvent<HTMLCanvasElement>,
      action: (editor: ShapeEditor, x: number, y: number) => void
    ) => {
      if (!currentEditor || !canvasRef.current) return;
      const {x, y} = getMouseCoordinates(e);
      action(currentEditor, x, y);
      redraw();
    },
    [currentEditor, redraw]
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) =>
      handleMouseEvent(e, (editor, x, y) => editor.onLBDown(x, y)),
    [handleMouseEvent]
  );

  const handleMouseUp = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) =>
      handleMouseEvent(e, (editor, x, y) => editor.onLBUp(x, y)),
    [handleMouseEvent]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) =>
      handleMouseEvent(e, (editor, x, y) => editor.onMouseMove(x, y)),
    [handleMouseEvent]
  );

  const handleToolSelect = useCallback(
    (EditorClass: new (shapes: (Shape | null)[]) => ShapeEditor, name: string) => {
      setCurrentEditor(new EditorClass(shapes));
      updateTitle(name);
    },
    [shapes]
  );

  const handlePointSelect = () => handleToolSelect(PointEditor, 'Point');
  const handleLineSelect = () => handleToolSelect(LineEditor, 'Line');
  const handleRectSelect = () => handleToolSelect(RectEditor, 'Rectangle');
  const handleEllipseSelect = () => handleToolSelect(EllipseEditor, 'Ellipse');

  const handleAbout = () => {
    const aboutContent = (
      <>
        <h4>Масив</h4><p> статичний, N = 111 </p>
        <h4>Гумовий слід</h4><p>пунктирна лінія чорного кольору</p>
        <h4>Прямокутник</h4>
        <p>
          Увід: від центру до одного з кутів<br></br>
          Відображення: чорний контур з кольоровим заповненням<br></br>
          Кольори заповнення: сірий<br></br>
        </p>

        <h4>Еліпс</h4>
        <p>
          Увід: по двом протилежним кутам охоплюючого прямокутника<br></br>
          Відображення: чорний контур з білим заповненням<br></br>
        </p>
        <h4> Позначка поточного типу об’єкту</h4>
        <p>в заголовку вікна</p>
      </>
    );
    setModalContent(aboutContent);
    setIsModalOpen(true);
  };

  return (
    <div className="editor-container">
      <MenuBar
        currentTool={currentTool}
        onPointSelect={handlePointSelect}
        onLineSelect={handleLineSelect}
        onRectSelect={handleRectSelect}
        onEllipseSelect={handleEllipseSelect}
        onClear={handleClear}
        onAbout={handleAbout}
      />

      <Canvas
        width={900}
        height={700}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        canvasRef={canvasRef}
      />

      <ModalWindow
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Варіант 11"
      >
        {modalContent}
      </ModalWindow>
    </div>
  );
};

export default GraphicEditor;