<<<<<<< HEAD
=======
import { NavLink } from 'react-router-dom';
>>>>>>> 2716f7d (tp_3)
import styles from './Sidebar.module.css';

interface Project {
    id: string;
    name: string;
    color: string;
}

interface SidebarProps {
    projects: Project[];
    isOpen: boolean;
<<<<<<< HEAD
}

export default function Sidebar({ projects, isOpen }: SidebarProps) {
=======
    onRename?: (project: Project) => void;
    onDelete?: (id: string) => void;
}

export default function Sidebar({ projects, isOpen, onRename, onDelete }: SidebarProps) {
>>>>>>> 2716f7d (tp_3)
    return (
        <aside className={`${styles.sidebar} ${isOpen ? styles.open : styles.closed}`}>
            <h2 className={styles.title}>Mes Projets</h2>
            <ul className={styles.list}>
                {projects.map(p => (
<<<<<<< HEAD
                    <li key={p.id} className={styles.item}>
                        <span className={styles.dot} style={{ background: p.color }} />
                        {p.name}
=======
                    <li key={p.id}>
                        <NavLink
                            to={`/projects/${p.id}`}
                            className={({ isActive }) =>
                                `${styles.item} ${isActive ? styles.active : ''}`
                            }
                        >
                            <div className={styles.projectInfo}>
                                <span className={styles.dot} style={{ background: p.color }} />
                                {p.name}
                            </div>
                            <div className={styles.actions}>
                                {onRename && (
                                    <button
                                        type="button"
                                        className={styles.actionBtn}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            onRename(p);
                                        }}
                                        title="Éditer"
                                    >
                                        ✏️
                                    </button>
                                )}
                                {onDelete && (
                                    <button
                                        type="button"
                                        className={styles.actionBtn}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            onDelete(p.id);
                                        }}
                                        title="Supprimer"
                                    >
                                        🗑️
                                    </button>
                                )}
                            </div>
                        </NavLink>
>>>>>>> 2716f7d (tp_3)
                    </li>
                ))}
            </ul>
        </aside>
    );
}
