import React from 'react'

const Tabs = () => {
  return (
    <calcite-tabs>
    <calcite-tab-nav slot="title-group">
        <calcite-tab-title selected>
            Watercraft
        </calcite-tab-title>
        <calcite-tab-title>Automobiles</calcite-tab-title>
        <calcite-tab-title>Aircraft</calcite-tab-title>
    </calcite-tab-nav>
    <calcite-tab selected>
        <calcite-notice icon="embark" open>
            <div slot="message">Recommended for coastal use</div>
        </calcite-notice>
    </calcite-tab>
    <calcite-tab>
        <calcite-notice icon="car" open>
            <div slot="message">A good choice for inland adventure</div>
        </calcite-notice>
    </calcite-tab>
    <calcite-tab>
        <calcite-notice icon="plane" open>
            <div slot="message">Cross continents quickly</div>
        </calcite-notice>
    </calcite-tab>
</calcite-tabs>
  )
}

export default Tabs