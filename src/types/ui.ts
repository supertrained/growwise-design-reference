
export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface ColumnDefinition {
  key: string;
  label: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: string;
  minWidth?: string;
  align?: 'left' | 'center' | 'right';
}

export interface ViewState {
  view: 'card' | 'table' | 'list';
  columns: string[];
  sort: {
    field: string;
    direction: 'asc' | 'desc';
  } | null;
  filters: FilterConfig[];
  search: string;
}

export interface FilterConfig {
  field: string;
  operator: 'equals' | 'contains' | 'not_equals' | 'is_true' | 'is_false';
  value: string;
  label: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  description?: string;
  duration?: number;
}
