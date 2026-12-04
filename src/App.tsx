import Jersey3D from './Jersey3D'
import FullBody3D from './FullBody3D'
import { useState } from 'react'
import {
  Shirt, Layers, Palette, Image, Type, Sparkles,
  Settings, Download, Undo2, Redo2, Moon, Sun,
  ChevronDown, Plus, Search, SlidersHorizontal,
  Maximize2, RotateCcw, Eye, LayoutGrid, Upload,
  CircleHelp, Menu
} from 'lucide-react'
import './App.css'

type Garment = 'Camiseta' | 'Pantalón' | 'Medias' | 'Full Body'
type ViewMode = '3D' | '2D' | 'DUAL'

function App() {
  const [garment, setGarment] = useState<Garment>('Camiseta')
  const [view, setView] = useState<ViewMode>('3D')
  const [freeView, setFreeView] = useState(false)
  const [dark, setDark] = useState(true)
  const [sleeve, setSleeve] = useState('Corta')
  const [activeTool, setActiveTool] = useState('Diseño')
  const [shirtColor, setShirtColor] = useState('#eeeeee')
const [shortColor, setShortColor] = useState('#eeeeee')
const [socksColor, setSocksColor] = useState('#eeeeee')
const color =
  garment === 'Camiseta'
    ? shirtColor
    : garment === 'Pantalón'
      ? shortColor
      : socksColor

const setColor = (newColor: string) => {
  if (garment === 'Camiseta') setShirtColor(newColor)
  else if (garment === 'Pantalón') setShortColor(newColor)
  else if (garment === 'Medias') setSocksColor(newColor)
}
  const [lighting, setLighting] = useState('HDR1')
  const [projectName, setProjectName] = useState('Mi equipación')

  const garments: Garment[] = ['Camiseta', 'Pantalón', 'Medias', 'Full Body']

  const tools = [
    { name: 'Diseño', icon: Shirt },
    { name: 'Piezas', icon: Layers },
    { name: 'Colores', icon: Palette },
    { name: 'Patrones', icon: LayoutGrid },
    { name: 'Logos', icon: Image },
    { name: 'Tipografía', icon: Type },
    { name: 'Texturas', icon: Sparkles },
  ]

  return (
    <main className={`app ${dark ? 'dark' : 'light'}`}>
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">M</div>
          <div>
            <strong>MVP</strong>
            <span>KIT CREATOR</span>
          </div>
        </div>

        <div className="project-title">
          <input
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            aria-label="Nombre del proyecto"
          />
          <span className="saved-status">● Guardado localmente</span>
        </div>

        <div className="top-actions">
          <button className="icon-button" title="Deshacer"><Undo2 /></button>
          <button className="icon-button" title="Rehacer"><Redo2 /></button>
          <button className="icon-button" onClick={() => setDark(!dark)} title="Cambiar tema">
            {dark ? <Sun /> : <Moon />}
          </button>
          <button className="export-button"><Download size={16} /> Exportar</button>
        </div>
      </header>

      <div className="workspace">
        <aside className="sidebar">
          <div className="sidebar-top">
            <button className="menu-button"><Menu /></button>
            <span>EDITOR</span>
          </div>

          <nav className="tool-list">
            {tools.map(({ name, icon: Icon }) => (
              <button
                key={name}
                className={`tool-button ${activeTool === name ? 'active' : ''}`}
                onClick={() => setActiveTool(name)}
              >
                <Icon size={20} />
                <span>{name}</span>
              </button>
            ))}
          </nav>

          <div className="sidebar-bottom">
            <button className="tool-button"><Settings /><span>Ajustes</span></button>
            <button className="tool-button"><CircleHelp /><span>Ayuda</span></button>
          </div>
        </aside>

        <section className="editor-area">
          <div className="editor-toolbar">
            <div className="garment-tabs">
              {garments.map(item => (
                <button
                  key={item}
                  className={garment === item ? 'selected' : ''}
                  onClick={() => setGarment(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="view-switch">
              {(['3D', '2D', 'DUAL'] as ViewMode[]).map(mode => (
                <button
                  key={mode}
                  className={view === mode ? 'selected' : ''}
                  onClick={() => setView(mode)}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className={`preview-area ${view.toLowerCase()}`}>
            <div className="preview-heading">
  <span><Eye size={15} /> VISTA PREVIA</span>

  <div className="preview-actions">
    <button onClick={() => setFreeView(!freeView)}>
      {freeView ? 'VOLVER' : 'VISTA LIBRE'}
    </button>

    <span className="live-dot">EN VIVO</span>
  </div>
</div>


            <div className={`model-stage ${view === 'DUAL' ? 'dual-view' : ''}`}>
  {garment === 'Camiseta' && (
    <>
      {(view === '3D' || view === 'DUAL') && (
        <div className="model-3d">
          <Jersey3D
            model={sleeve === 'Larga' ? '/Larga.glb' : '/camiseta_paneles.glb'}
            color={shirtColor}
            lighting={lighting}
            freeView={freeView}
          />
        </div>
      )}

      {(view === '2D' || view === 'DUAL') && (
        <div className="model-2d view-2d">
          <div className="view-2d-side">

          <div
  className="shirt-2d-color"
  style={{ backgroundColor: shirtColor }}
>
  <img
    src="/frente2D.png"
    alt="Camiseta frontal"
  />
</div>
            <span>FRENTE</span>
          </div>

          <div className="view-2d-side">
            <div
  className="shirt-2d-color shirt-2d-back"
  style={{ backgroundColor: shirtColor }}
>
  <img
    src="/atras2D.png"
    alt="Camiseta trasera"
  />
</div>
            <span>ESPALDA</span>
          </div>
        </div>
      )}
    </>
  )}
  {(garment === 'Pantalón' || garment === 'Medias') && (
  <>
    {(view === '3D' || view === 'DUAL') && (
      <div className="model-3d">
        <Jersey3D
          model={garment === 'Pantalón' ? '/short3D.glb' : '/medias3D.glb'}
          color={color}
          lighting={lighting}
        />
      </div>
    )}

    {(view === '2D' || view === 'DUAL') && (
      <div className="model-2d view-2d">

        {garment === 'Pantalón' && (
          <div className="view-2d-side">
            <div
              className="shirt-2d-color"
              style={{
                backgroundColor: shortColor,
                WebkitMaskImage: 'url("/short2D.png")',
                maskImage: 'url("/short2D.png")',
              }}
            />
            <span>FRENTE</span>
          </div>
        )}

        {garment === 'Medias' && (
          <div className="view-2d-side">
            <div
              className="shirt-2d-color"
              style={{
                backgroundColor: socksColor,
                WebkitMaskImage: 'url("/medias2D.png")',
                maskImage: 'url("/medias2D.png")',
              }}
            />
            <span>MEDIAS</span>
          </div>
        )}

           </div>
    )}
  </>
)}

{garment === 'Full Body' && (view === '3D' || view === 'DUAL') && (
  <div className="model-3d">
    <FullBody3D
      shirtColor={shirtColor}
      shortColor={shortColor}
      sleeve={sleeve}
      lighting={lighting}
    />
  </div>
)}
</div>

            <div className="preview-controls">
              <button title="Restablecer vista"><RotateCcw /></button>
              <span>Arrastrá para girar · Rueda para zoom</span>
              <button title="Pantalla completa"><Maximize2 /></button>
            </div>
          </div>

          <div className="bottom-bar">
            <span>PROYECTO · {projectName}</span>
            <span>UNIDADES: CM</span>
            <span>ESCALA 100%</span>
          </div>
        </section>

        <aside className="properties-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">PERSONALIZACIÓN</span>
              <h2>{activeTool}</h2>
            </div>
            <button className="icon-button"><SlidersHorizontal /></button>
          </div>

          <div className="panel-content">
            {activeTool === 'Diseño' && (
              <>
                <section className="control-section">
                  <h3>Prenda seleccionada</h3>
                  <div className="selected-garment">
                    <Shirt size={22} />
                    <div><strong>{garment}</strong><span>Modelo deportivo profesional</span></div>
                    <ChevronDown size={17} />
                  </div>
                </section>

                {garment === 'Camiseta' && (
                  <section className="control-section">
                    <h3>Tipo de manga</h3>
                    <div className="option-row">
                      {['Corta', 'Larga'].map(option => (
                        <button
                          key={option}
                          className={sleeve === option ? 'option selected' : 'option'}
                          onClick={() => setSleeve(option)}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                <section className="control-section">
                  <div className="section-title-row">
                    <h3>Color principal</h3>
                    <span className="color-code">{color.toUpperCase()}</span>
                  </div>
                  <div className="color-control">
                    <input
                      type="color"
                      value={color}
                      onChange={e => setColor(e.target.value)}
                      aria-label="Elegir color"
                    />
                    <div><strong>Color de la prenda</strong><span>Seleccioná el color base</span></div>
                  </div>
                </section>

                <section className="control-section">
                  <h3>Accesos rápidos</h3>
                  <div className="quick-grid">
                    <button onClick={() => setActiveTool('Piezas')}><Layers />Piezas</button>
                    <button onClick={() => setActiveTool('Colores')}><Palette />Colores</button>
                    <button onClick={() => setActiveTool('Logos')}><Image />Logos</button>
                    <button onClick={() => setActiveTool('Patrones')}><LayoutGrid />Patrones</button>
                  </div>
                </section>
              </>
            )}

<section className="control-section">
  <h3>Iluminación 3D</h3>

  <div className="lighting-group">
    <strong>DÍA</strong>
    <div className="option-row">
      {[
        ['DIA_FRENTE', 'Frente'],
        ['DIA_DERECHA', 'Derecha'],
        ['DIA_IZQUIERDA', 'Izquierda'],
      ].map(([value, label]) => (
        <button
          key={value}
          className={lighting === value ? 'option selected' : 'option'}
          onClick={() => setLighting(value)}
        >
          {label}
        </button>
      ))}
    </div>
  </div>

  <div className="lighting-group">
    <strong>NOCHE</strong>
    <div className="option-row">
      {[
        ['NOCHE_FRENTE', 'Frente'],
        ['NOCHE_DERECHA', 'Derecha'],
        ['NOCHE_IZQUIERDA', 'Izquierda'],
      ].map(([value, label]) => (
        <button
          key={value}
          className={lighting === value ? 'option selected' : 'option'}
          onClick={() => setLighting(value)}
        >
          {label}
        </button>
      ))}
    </div>
  </div>

  <div className="option-row">
    <button
      className={lighting === 'STUDIO' ? 'option selected' : 'option'}
      onClick={() => setLighting('STUDIO')}
    >
      STUDIO
    </button>

    <button
      className={lighting === 'HDR1' ? 'option selected' : 'option'}
      onClick={() => setLighting('HDR1')}
    >
      HDR1
    </button>
  </div>
</section>
            {activeTool !== 'Diseño' && (
              <section className="control-section tool-placeholder">
                <div className="placeholder-icon">
                  {activeTool === 'Piezas' && <Layers />}
                  {activeTool === 'Colores' && <Palette />}
                  {activeTool === 'Patrones' && <LayoutGrid />}
                  {activeTool === 'Logos' && <Image />}
                  {activeTool === 'Tipografía' && <Type />}
                  {activeTool === 'Texturas' && <Sparkles />}
                </div>
                <h3>Panel de {activeTool}</h3>
                <p>Este espacio está preparado. Vamos a incorporar sus herramientas en las próximas etapas.</p>
                <button className="add-button"><Plus size={16} /> Agregar elemento</button>
              </section>
            )}

            <section className="control-section library-section">
              <div className="section-title-row">
                <h3>Biblioteca</h3>
                <button className="text-button">Ver todo</button>
              </div>
              <div className="library-search">
                <Search size={16} />
                <span>Buscar recursos...</span>
              </div>
              <button className="upload-button"><Upload size={17} /> Importar archivos</button>
            </section>
          </div>

          <div className="panel-footer">
            <span> M V P </span>
            <span>CREATOR STUDIO · 2026</span>
          </div>
        </aside>
      </div>
    </main>
  )
}

export default App
