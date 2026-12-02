import type { ReactElement } from "react"
import styles from "./NewsGrid.module.css"

export function NewsGrid({ children }: { children: ReactElement[] }) {
  const count = children.length
  // Four or five stories fit two equal closing rows on a wide screen.
  const desktopColumns = count === 4 || count === 5 ? 2 : 3

  return (
    <div className={styles.grid} data-desktop-columns={desktopColumns} data-opening-count={count % desktopColumns}>
      {children}
    </div>
  )
}
