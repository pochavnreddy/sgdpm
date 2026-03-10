import React, { useState, useMemo } from 'react';

/* =====================================================
   TYPES
   ===================================================== */
type DotColor = 'green' | 'yellow' | 'red' | '';

interface ProgressDot {
    color: DotColor;
    tooltip?: string;
}

interface Task {
    id: number;
    patient: string;
    createdOn: string;
    progress: ProgressDot[];
    status: string;
    product: string;
    expDate: string;
    expDanger?: boolean;
    actionLabel: string;
    actionModal?: string;
}

/* =====================================================
   SAMPLE DATA  (mirrors tasks.html)
   ===================================================== */
const INITIAL_TASKS: Task[] = [
    { id: 1,  patient: 'Nick Holroyd',        createdOn: '7/23/25', progress: [{color:''},{color:''},{color:''},{color:''},{color:''}],                                   status: 'Ready For Order',      product: 'Shoes',       expDate: '7/24/25',  expDanger: true,  actionLabel: 'Order Shoes',         actionModal: 'shoe-order' },
    { id: 2,  patient: 'Marc Vetrano',         createdOn: '7/23/25', progress: [{color:'green',tooltip:'Stage 1'},{color:'green',tooltip:'Stage 2'},{color:''},{color:''},{color:''}], status: 'Missing Patient Info', product: 'Shoes',       expDate: '8/12/25',  actionLabel: 'Fitting' },
    { id: 3,  patient: 'Frank Molina',         createdOn: '7/23/25', progress: [{color:'green'},{color:'green'},{color:'green'},{color:''},{color:''}],                    status: 'Missing Documents',    product: 'Shoes',       expDate: '10/03/25', actionLabel: 'Dispensing Form' },
    { id: 4,  patient: 'George Clooney',       createdOn: '7/23/25', progress: [{color:'green'},{color:'green'},{color:'green'},{color:''},{color:''}],                    status: 'Pending Returns',      product: 'CGM',         expDate: '10/03/25', actionLabel: 'Proof of Delivery' },
    { id: 5,  patient: 'Christopher Walken',   createdOn: '7/23/25', progress: [{color:'green'},{color:'red',tooltip:'Problem at stage 2'},{color:''},{color:''},{color:''}], status: 'Unable to Assist',  product: 'Compression', expDate: '10/03/25', actionLabel: 'Acknowledge' },
    { id: 6,  patient: 'Stephen Hawking',      createdOn: '7/23/25', progress: [{color:'green'},{color:'green'},{color:''},{color:''},{color:''}],                         status: 'Notes',                product: 'Compression', expDate: '10/03/25', actionLabel: 'View Notes' },
    { id: 7,  patient: 'Frank Molina',         createdOn: '7/23/25', progress: [{color:'green'},{color:'green'},{color:'green'},{color:''},{color:''}],                    status: 'Missing Documents',    product: 'CGM',         expDate: '10/03/25', actionLabel: 'Upload Documents' },
    { id: 8,  patient: 'Frank Molina',         createdOn: '7/23/25', progress: [{color:'green'},{color:'green'},{color:'green'},{color:''},{color:''}],                    status: 'Missing Documents',    product: 'Compression', expDate: '10/03/25', actionLabel: 'Upload Documents' },
    { id: 9,  patient: 'Frank Molina',         createdOn: '7/23/25', progress: [{color:'green'},{color:'green'},{color:'green'},{color:''},{color:''}],                    status: 'Missing Documents',    product: 'CGM',         expDate: '10/03/25', actionLabel: 'Upload Documents' },
    { id: 10, patient: 'Frank Molina',         createdOn: '7/23/25', progress: [{color:'green'},{color:'green'},{color:'green'},{color:''},{color:''}],                    status: 'Missing Documents',    product: 'CGM',         expDate: '10/03/25', actionLabel: 'Upload Documents' },
    { id: 11, patient: 'Frank Molina',         createdOn: '7/23/25', progress: [{color:'green'},{color:'green'},{color:'green'},{color:''},{color:''}],                    status: 'Missing Documents',    product: 'Compression', expDate: '10/03/25', actionLabel: 'Upload Documents' },
    { id: 12, patient: 'Frank Molina',         createdOn: '7/23/25', progress: [{color:'green'},{color:'green'},{color:'green'},{color:''},{color:''}],                    status: 'Missing Documents',    product: 'Shoes',       expDate: '10/03/25', actionLabel: 'Upload Documents' },
    { id: 13, patient: 'Frank Molina',         createdOn: '7/23/25', progress: [{color:'green'},{color:'green'},{color:'green'},{color:''},{color:''}],                    status: 'Missing Documents',    product: 'Shoes',       expDate: '10/03/25', actionLabel: 'Upload Documents' },
    { id: 14, patient: 'Frank Molina',         createdOn: '7/23/25', progress: [{color:'green'},{color:'green'},{color:'green'},{color:''},{color:''}],                    status: 'Missing Documents',    product: 'Compression', expDate: '10/03/25', actionLabel: 'Upload Documents' },
];

const FILTER_OPTIONS = [
    'Missing Patient Info',
    'Missing Documents',
    'Ready For Order',
    'Pending Returns',
    'Unable to Assist',
    'Notes',
];

const ROWS_PER_PAGE = 10;

/* =====================================================
   SUB-COMPONENTS
   ===================================================== */
const ProgressDots: React.FC<{ dots: ProgressDot[] }> = ({ dots }) => (
    <div className="progress" role="img">
        {dots.map((d, i) => (
            <span
                key={i}
                className={`dot${d.color ? ` ${d.color}` : ''}`}
                data-title={d.tooltip}
            />
        ))}
    </div>
);

/* =====================================================
   TASKS PAGE
   ===================================================== */
interface TasksProps {
    onRowClick?: () => void;
    onActionClick?: (modalKey: string) => void;
}

const Tasks: React.FC<TasksProps> = ({ onRowClick, onActionClick }) => {
    const [searchQuery,     setSearchQuery]     = useState('');
    const [activeFilters,   setActiveFilters]   = useState<string[]>([]);
    const [filterOpen,      setFilterOpen]      = useState(false);
    const [currentPage,     setCurrentPage]     = useState(1);
    const [sortAsc,         setSortAsc]         = useState(true);

    /* ---- filtering ---- */
    const filtered = useMemo(() => {
        let rows = INITIAL_TASKS;

        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            rows = rows.filter(r =>
                r.patient.toLowerCase().includes(q) ||
                r.status.toLowerCase().includes(q)  ||
                r.product.toLowerCase().includes(q)
            );
        }

        if (activeFilters.length) {
            rows = rows.filter(r => activeFilters.includes(r.status));
        }

        return rows;
    }, [searchQuery, activeFilters]);

    /* ---- sorting by order progress (dot count) ---- */
    const sorted = useMemo(() => {
        return [...filtered].sort((a, b) => {
            const countA = a.progress.filter(d => d.color).length;
            const countB = b.progress.filter(d => d.color).length;
            return sortAsc ? countA - countB : countB - countA;
        });
    }, [filtered, sortAsc]);

    /* ---- pagination ---- */
    const totalPages  = Math.max(1, Math.ceil(sorted.length / ROWS_PER_PAGE));
    const paginated   = sorted.slice((currentPage - 1) * ROWS_PER_PAGE, currentPage * ROWS_PER_PAGE);

    const toggleFilter = (f: string) => {
        setActiveFilters(prev =>
            prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]
        );
        setCurrentPage(1);
    };

    const removeFilter = (f: string) => {
        setActiveFilters(prev => prev.filter(x => x !== f));
    };

    return (
        <div className="page-wrap">
            {/* Stat Cards */}
            <div className="stat-cards">
                <div className="stat-card">
                    <div className="icon"><i className="fas fa-prescription-bottle-medical" /></div>
                    <div className="count">1</div>
                    <div className="stat-card-label">Pending RX</div>
                </div>
                <div className="stat-card">
                    <div className="icon"><i className="fas fa-shoe-prints" /></div>
                    <div className="count">3</div>
                    <div className="stat-card-label">Needs Fitting</div>
                </div>
                <div className="stat-card">
                    <div className="icon"><i className="fas fa-file-prescription" /></div>
                    <div className="count">2</div>
                    <div className="stat-card-label">Pending Dispensing Forms</div>
                </div>
            </div>

            {/* Table Header */}
            <div className="table-header-row">
                <div className="table-header-left">
                    You have <span className="count">{filtered.length}</span> tasks that need attention.
                </div>
                <button className="tertiary-btn">
                    <span>Export Table</span>
                    <i className="fas fa-file-export" />
                </button>
            </div>

            {/* Search & Filter */}
            <div className="search-filter-row">
                <div className="search-box">
                    <i className="fas fa-search" />
                    <input
                        type="text"
                        placeholder="Search by name, status, or product..."
                        value={searchQuery}
                        onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                        aria-label="Search tasks"
                    />
                </div>

                <div className="search-filter-container">
                    <div
                        className="tertiary-btn"
                        role="button"
                        tabIndex={0}
                        onClick={() => setFilterOpen(o => !o)}
                        onKeyDown={e => e.key === 'Enter' && setFilterOpen(o => !o)}
                    >
                        <span>Filter Results</span>
                        <i className="fas fa-filter" />
                    </div>

                    <div className={`search-filter-card${filterOpen ? ' open' : ''}`}>
                        {FILTER_OPTIONS.map(opt => (
                            <label key={opt}>
                                <input
                                    type="checkbox"
                                    checked={activeFilters.includes(opt)}
                                    onChange={() => toggleFilter(opt)}
                                />
                                {opt}
                            </label>
                        ))}
                    </div>
                </div>

                <div className="search-filter-chips-container">
                    {activeFilters.map(f => (
                        <span key={f} className="filter-chip">
                            {f}
                            <span className="filter-chip-close" onClick={() => removeFilter(f)}>&times;</span>
                        </span>
                    ))}
                </div>
            </div>

            {/* Table */}
            <div className="table-wrap" role="region" aria-label="Tasks table">
                <table>
                    <thead>
                        <tr>
                            <th>PATIENT <i className="fas fa-caret-down unsortable-header" /></th>
                            <th>CREATED ON <i className="fas fa-caret-down unsortable-header" /></th>
                            <th
                                className="sortable-header"
                                onClick={() => setSortAsc(a => !a)}
                                style={{ cursor: 'pointer' }}
                            >
                                ORDER PROGRESS <i className={`fas fa-caret-${sortAsc ? 'up' : 'down'}`} />
                            </th>
                            <th>STATUS <i className="fas fa-caret-down unsortable-header" /></th>
                            <th>PRODUCT <i className="fas fa-caret-down unsortable-header" /></th>
                            <th>EXP. DATE <i className="fas fa-caret-down unsortable-header" /></th>
                            <th aria-hidden="true" />
                        </tr>
                    </thead>
                    <tbody>
                        {paginated.length === 0 ? (
                            <tr>
                                <td colSpan={7} style={{ textAlign: 'center', padding: 24, color: '#777' }}>
                                    No results found.
                                </td>
                            </tr>
                        ) : (
                            paginated.map(task => (
                                <tr
                                    key={task.id}
                                    data-status={task.status}
                                    onClick={() => onRowClick?.()}
                                >
                                    <td>{task.patient}</td>
                                    <td>{task.createdOn}</td>
                                    <td className="progress-cell">
                                        <ProgressDots dots={task.progress} />
                                    </td>
                                    <td>{task.status}</td>
                                    <td>{task.product}</td>
                                    <td className={task.expDanger ? 'text-danger' : ''}>{task.expDate}</td>
                                    <td className="action-cell">
                                        <button
                                            className="action-btn"
                                            onClick={e => {
                                                e.stopPropagation();
                                                if (task.actionModal) onActionClick?.(task.actionModal);
                                            }}
                                        >
                                            {task.actionLabel}
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="pagination">
                <div
                    className={`pagination-prev-frame${currentPage === 1 ? ' disabled' : ''}`}
                    onClick={() => currentPage > 1 && setCurrentPage(p => p - 1)}
                >
                    <div className="pagination-prev-icon"><i className="fa-solid fa-caret-left" /></div>
                    <div className="prev">PREV</div>
                </div>

                <div className="pagination-numbers">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                        <div
                            key={n}
                            className={`pagination-number${n === currentPage ? ' active' : ''}`}
                            onClick={() => setCurrentPage(n)}
                        >
                            {n}
                        </div>
                    ))}
                </div>

                <div
                    className={`pagination-next-frame${currentPage === totalPages ? ' disabled' : ''}`}
                    onClick={() => currentPage < totalPages && setCurrentPage(p => p + 1)}
                >
                    <div className="next">NEXT</div>
                    <div className="pagination-next-icon"><i className="fa-solid fa-caret-right" /></div>
                </div>
            </div>
        </div>
    );
};

export default Tasks;
