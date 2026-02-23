import React, { useEffect, useState } from 'react'

const Header = ({ viewRef, basemapExpandRef }) => {
    const [bmPressed, setBmPressed] = useState(false)

    useEffect(() => {
        let watchHandle = null
        let pollId = null

        const attachWatcher = () => {
            const be = basemapExpandRef?.current
            if (!be) return
            // set initial
            try { setBmPressed(!!be.expanded) } catch (e) {}
            // attach watch if available
            try {
                if (typeof be.watch === 'function') {
                    watchHandle = be.watch('expanded', (val) => setBmPressed(!!val))
                }
            } catch (e) {
                // ignore
            }
        }

        attachWatcher()
        // If Expand isn't ready yet, poll briefly until it's created
        if (!watchHandle && !basemapExpandRef?.current) {
            pollId = setInterval(attachWatcher, 200)
        }

        return () => {
            if (pollId) clearInterval(pollId)
            if (watchHandle && typeof watchHandle.remove === 'function') watchHandle.remove()
        }
    }, [basemapExpandRef])

    const goHome = () => {
        const v = viewRef?.current
        if (v) v.goTo({ center: [78.9629, 20.5937], zoom: 5 })
    }

    const zoomIn = () => {
        const v = viewRef?.current
        if (v) v.goTo({ zoom: v.zoom + 1 })
    }

    const zoomOut = () => {
        const v = viewRef?.current
        if (v) v.goTo({ zoom: Math.max(1, v.zoom - 1) })
    }

    const openBasemapGallery = () => {
        const be = basemapExpandRef?.current
        if (be) {
            be.expanded = !be.expanded
        } else {
            // fallback: toggle basemap directly if Expand not ready
            const v = viewRef?.current
            if (v && v.map) {
                const id = v.map.basemap && v.map.basemap.id ? v.map.basemap.id : ''
                v.map.basemap = id === 'streets' ? 'topo-vector' : 'streets'
            }
        }
    }

    const locateMe = () => {
        const v = viewRef?.current
        if (!v) return
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((pos) => {
                const { latitude, longitude } = pos.coords
                v.goTo({ center: [longitude, latitude], zoom: 12 })
            }, () => alert('Unable to get location'))
        } else {
            alert('Geolocation not supported')
        }
    }

    return (
        <header className="header">
            <div className="left">
                <span className="company-name">GeoViz</span>
            </div>
            <div className="controls">
                <div className="nav-group">
                    <button className="btn" onClick={goHome}>Home</button>
                    <button className="btn" onClick={zoomIn}>+</button>
                    <button className="btn" onClick={zoomOut}>-</button>
                    <button className="btn" onClick={locateMe}>Locate</button>
                </div>

                <div className="basemap-group">
                    <button className="btn basemap-btn" onClick={openBasemapGallery} aria-pressed={bmPressed}>
                        <span className="bm-icon">🗺️</span>
                        <span className="bm-label">Basemap</span>
                    </button>
                </div>
            </div>
            <div className="right">
                <span className="username">Dinesh</span>
            </div>
        </header>
    );
}

// Add CSS for responsiveness and small control styles
const styles = `
.header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
    background: linear-gradient(90deg, #ffffff, #f6f9fc);
    border-bottom: 1px solid rgba(0,0,0,0.06);
    gap: 12px;
}

.left { display: flex; align-items: center; gap: 12px; }

.company-name { font-weight: 600; color: #1f2d3d; }
.username { color: #5f6b76; font-size: 13px }

.controls { display: flex; align-items: center; gap: 12px; }

.btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 10px;
    border-radius: 6px;
    border: 1px solid rgba(31,45,61,0.08);
    background: #fff;
    color: #1f2d3d;
    cursor: pointer;
    font-size: 13px;
    transition: transform 120ms ease, box-shadow 120ms ease, background 120ms ease;
}

.btn:hover { transform: translateY(-2px); box-shadow: 0 6px 18px rgba(31,45,61,0.06); }

.basemap-group { display:flex; align-items:center }
.basemap-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    background: linear-gradient(180deg,#fff,#f8fbff);
    border: 1px solid rgba(20,90,200,0.14);
    color: #114b8a;
    font-weight: 600;
}
.bm-icon { font-size: 16px; }
.bm-label { display: inline-block }

/* Make Basemap button visually active when aria-pressed=true */
.basemap-btn[aria-pressed="true"] {
    background: linear-gradient(180deg,#eaf4ff,#d7ecff);
    box-shadow: 0 8px 22px rgba(17,75,138,0.12);
}

@media (max-width: 720px) {
    .controls { gap: 8px; flex-wrap: wrap }
    .bm-label { display: none }
}

@media (max-width: 600px) {
    .header { flex-direction: column; align-items: stretch }
    .left, .controls, .right { width: 100%; display:flex; justify-content: space-between }
    .controls { margin-top: 8px }
}
`;

// Inject styles into the document head
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);

export default Header