import React, { useEffect, useRef } from 'react'
import './App.css'
import './styles/basemap.css'
import '@esri/calcite-components/dist/calcite/calcite.css'
import { defineCustomElements } from '@esri/calcite-components/dist/loader'
import MapView from '@arcgis/core/views/MapView'
import Map from '@arcgis/core/Map'
import WebMap from '@arcgis/core/WebMap'
import Bookmarks from '@arcgis/core/widgets/Bookmarks'
import Expand from '@arcgis/core/widgets/Expand'
import Header from './components/Header'


function App() {  

  const viewRef = useRef(null)
  const basemapExpandRef = useRef(null)

  useEffect(() => {

    const map = new Map({
      basemap: 'topo-vector' // Topographic vector map
    })

    const view = new MapView({
      container: 'MapViewDiv',
      map: map,
      center: [78.9629, 20.5937], // Longitude, latitude of India
      zoom: 5
    });

    // expose view to other components via ref
    viewRef.current = view

    // Add a Search widget
    import('@arcgis/core/widgets/Search').then(({ default: Search }) => {
      const search = new Search({ view });
      view.ui.add(search, { position: 'top-right' });
    });

    // Add a BasemapToggle (switch between topo and streets)
    import('@arcgis/core/widgets/BasemapToggle').then(({ default: BasemapToggle }) => {
      const toggle = new BasemapToggle({
        view,
        nextBasemap: 'streets'
      });
      view.ui.add(toggle, { position: 'top-left' });
    });

    // Add a BasemapGallery wrapped in an Expand so users can choose basemaps
    import('@arcgis/core/widgets/BasemapGallery').then(({ default: BasemapGallery }) => {
      const basemapGallery = new BasemapGallery({ view });
      const basemapExpand = new Expand({ view, content: basemapGallery, expanded: false });
      view.ui.add(basemapExpand, { position: 'top-left' });
      basemapExpandRef.current = basemapExpand
    });

    return () => {
      if (view) {
        view.destroy()
      }
    }
  }, [])

  return (
    <div className="App"> 
      <Header viewRef={viewRef} basemapExpandRef={basemapExpandRef} /> 
      <div id='MapViewDiv' style={{ flex: 1, width: '100%' }}></div>
    </div>
  )
}

export default App