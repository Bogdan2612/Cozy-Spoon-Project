import { createContext, useContext, useId, useMemo, useRef, useState } from 'react'
import '../styles/tabs.css'

/**
 * Advanced pattern: COMPOUND COMPONENTS.
 * <Tabs> keeps the selected tab in state and shares it through context with its
 * children <Tabs.List>, <Tabs.Tab> and <Tabs.Panel>. The user of the component
 * decides the markup and order, the component takes care of ARIA and the keyboard.
 *
 *   <Tabs defaultValue="a">
 *     <Tabs.List label="Sections"><Tabs.Tab value="a">A</Tabs.Tab>...</Tabs.List>
 *     <Tabs.Panel value="a">...</Tabs.Panel>
 *   </Tabs>
 */
const TabsContext = createContext(null)

function useTabs() {
  const context = useContext(TabsContext)
  if (!context) throw new Error('Tabs.* components must be used inside <Tabs>')
  return context
}

export default function Tabs({ defaultValue, children }) {
  const [selected, setSelected] = useState(defaultValue)
  const baseId = useId()
  const value = useMemo(() => ({ selected, setSelected, baseId }), [selected, baseId])

  return (
    <TabsContext.Provider value={value}>
      <div className="tabs">{children}</div>
    </TabsContext.Provider>
  )
}

function TabList({ label, children }) {
  const listRef = useRef(null)

  // Arrow keys / Home / End move between tabs (WAI-ARIA tabs pattern).
  const handleKeyDown = (event) => {
    const tabs = [...listRef.current.querySelectorAll('[role="tab"]')]
    const index = tabs.indexOf(document.activeElement)
    if (index === -1) return

    let next = null
    if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length]
    if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length]
    if (event.key === 'Home') next = tabs[0]
    if (event.key === 'End') next = tabs[tabs.length - 1]

    if (next) {
      event.preventDefault()
      next.focus()
      next.click()
    }
  }

  return (
    // The key handler is on the tablist container, as the ARIA tabs pattern recommends.
    // eslint-disable-next-line jsx-a11y/interactive-supports-focus
    <div role="tablist" aria-label={label} className="tabs__list" ref={listRef} onKeyDown={handleKeyDown}>
      {children}
    </div>
  )
}

function Tab({ value, children }) {
  const { selected, setSelected, baseId } = useTabs()
  const isSelected = selected === value

  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      aria-selected={isSelected}
      aria-controls={`${baseId}-panel-${value}`}
      tabIndex={isSelected ? 0 : -1}
      className={`tabs__tab${isSelected ? ' tabs__tab--active' : ''}`}
      onClick={() => setSelected(value)}
    >
      {children}
    </button>
  )
}

function Panel({ value, children }) {
  const { selected, baseId } = useTabs()

  return (
    <div
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      hidden={selected !== value}
      className="tabs__panel"
      tabIndex={0}
    >
      {children}
    </div>
  )
}

Tabs.List = TabList
Tabs.Tab = Tab
Tabs.Panel = Panel
