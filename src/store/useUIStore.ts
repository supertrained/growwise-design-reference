
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { FilterConfig } from '@/types/ui';
import { PlantFilterState } from '@/components/plants/PlantSpecificFilters';


interface UIState {
  // Plant view state
  plantsView: 'card' | 'table';
  plantsSearchQuery: string;
  plantsVisibleColumns: string[];
  plantsSortConfig: { key: string; direction: 'asc' | 'desc' } | null;
  plantsFilters: PlantFilterState;
  plantsGroupBy: 'none' | 'space' | 'maturity_stage' | 'planting_date';
  
  // Space plants view state
  spacePlantsView: 'card' | 'table';
  spacePlantsSearchQuery: string;
  spacePlantsVisibleColumns: string[];
  spacePlantsSortConfig: { key: string; direction: 'asc' | 'desc' } | null;
  spacePlantsFilters: PlantFilterState;
  
  // Spaces view state
  spacesSearchQuery: string;
  
  // Dashboard display mode
  dashboardDisplayMode: 'pinned' | 'all';
  
  // AI response mode
  answerMode: 'concise' | 'complete';
  
  // Text size accessibility setting
  textSize: 'small' | 'normal' | 'large';  // App-wide (excludes navbars)
  chatTextSize: 'small' | 'normal' | 'large';  // Chat experience only
  
  // Global UI state
  sidebarOpen: boolean;
  theme: 'light' | 'dark' | 'system';
  
  // Actions
  setPlantsView: (view: 'card' | 'table') => void;
  setPlantsSearchQuery: (query: string) => void;
  setPlantsVisibleColumns: (columns: string[]) => void;
  togglePlantColumn: (columnKey: string) => void;
  setPlantsSortConfig: (config: { key: string; direction: 'asc' | 'desc' } | null) => void;
  setPlantsFilters: (filters: PlantFilterState) => void;
  setPlantsGroupBy: (groupBy: 'none' | 'space' | 'maturity_stage' | 'planting_date') => void;
  
  // Space plants actions
  setSpacePlantsView: (view: 'card' | 'table') => void;
  setSpacePlantsSearchQuery: (query: string) => void;
  setSpacePlantsVisibleColumns: (columns: string[]) => void;
  toggleSpacePlantColumn: (columnKey: string) => void;
  setSpacePlantsSortConfig: (config: { key: string; direction: 'asc' | 'desc' } | null) => void;
  setSpacePlantsFilters: (filters: PlantFilterState) => void;
  
  setSpacesSearchQuery: (query: string) => void;
  setDashboardDisplayMode: (mode: 'pinned' | 'all') => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setAnswerMode: (mode: 'concise' | 'complete') => void;
  setTextSize: (size: 'small' | 'normal' | 'large') => void;
  setChatTextSize: (size: 'small' | 'normal' | 'large') => void;
  resetPlantsState: () => void;
}

const defaultVisibleColumns = [
  'image', 'plant_name', 'scientific_name', 'space', 'planting_date', 'maturity_stage'
];

export const useUIStore = create<UIState>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        plantsView: 'card',
        plantsSearchQuery: '',
        plantsVisibleColumns: defaultVisibleColumns,
        plantsSortConfig: null,
        plantsFilters: {},
        plantsGroupBy: 'none',
        
        // Space plants state
        spacePlantsView: 'card',
        spacePlantsSearchQuery: '',
        spacePlantsVisibleColumns: defaultVisibleColumns,
        spacePlantsSortConfig: null,
        spacePlantsFilters: {},
        
        spacesSearchQuery: '',
        dashboardDisplayMode: 'pinned',
        answerMode: 'concise',
        textSize: 'normal',
        chatTextSize: 'normal',
        sidebarOpen: false,
        theme: 'system',

        // Actions
        setPlantsView: (view: 'card' | 'table') => set({ plantsView: view }),
        
        setPlantsSearchQuery: (query: string) => set({ plantsSearchQuery: query }),
        
        setPlantsVisibleColumns: (columns: string[]) => set({ plantsVisibleColumns: columns }),
        
        togglePlantColumn: (columnKey: string) => {
          const { plantsVisibleColumns } = get();
          const newColumns = plantsVisibleColumns.includes(columnKey)
            ? plantsVisibleColumns.filter(col => col !== columnKey)
            : [...plantsVisibleColumns, columnKey];
          set({ plantsVisibleColumns: newColumns });
        },
        
        setPlantsSortConfig: (config: { key: string; direction: 'asc' | 'desc' } | null) => 
          set({ plantsSortConfig: config }),
        
        setPlantsFilters: (filters: PlantFilterState) => set({ plantsFilters: filters }),
        
        setPlantsGroupBy: (groupBy: 'none' | 'space' | 'maturity_stage' | 'planting_date') => 
          set({ plantsGroupBy: groupBy }),
        
        // Space plants actions
        setSpacePlantsView: (view: 'card' | 'table') => set({ spacePlantsView: view }),
        
        setSpacePlantsSearchQuery: (query: string) => set({ spacePlantsSearchQuery: query }),
        
        setSpacePlantsVisibleColumns: (columns: string[]) => set({ spacePlantsVisibleColumns: columns }),
        
        toggleSpacePlantColumn: (columnKey: string) => {
          const { spacePlantsVisibleColumns } = get();
          const newColumns = spacePlantsVisibleColumns.includes(columnKey)
            ? spacePlantsVisibleColumns.filter(col => col !== columnKey)
            : [...spacePlantsVisibleColumns, columnKey];
          set({ spacePlantsVisibleColumns: newColumns });
        },
        
        setSpacePlantsSortConfig: (config: { key: string; direction: 'asc' | 'desc' } | null) => 
          set({ spacePlantsSortConfig: config }),
        
        setSpacePlantsFilters: (filters: PlantFilterState) => set({ spacePlantsFilters: filters }),
        
        setSpacesSearchQuery: (query: string) => set({ spacesSearchQuery: query }),
        
        setDashboardDisplayMode: (mode: 'pinned' | 'all') => set({ dashboardDisplayMode: mode }),
        
        toggleSidebar: () => {
          const { sidebarOpen } = get();
          set({ sidebarOpen: !sidebarOpen });
        },
        
        setSidebarOpen: (open: boolean) => set({ sidebarOpen: open }),
        
        setTheme: (theme: 'light' | 'dark' | 'system') => set({ theme }),
        
        setAnswerMode: (mode: 'concise' | 'complete') => set({ answerMode: mode }),
        
        setTextSize: (size: 'small' | 'normal' | 'large') => set({ textSize: size }),
        
        setChatTextSize: (size: 'small' | 'normal' | 'large') => set({ chatTextSize: size }),
        
        resetPlantsState: () => set({
          plantsView: 'card',
          plantsSearchQuery: '',
          plantsVisibleColumns: defaultVisibleColumns,
          plantsSortConfig: null,
          plantsFilters: {},
          plantsGroupBy: 'none'
        }),
      }),
      {
        name: 'ui-store',
        partialize: (state) => ({
          plantsView: state.plantsView,
          plantsVisibleColumns: state.plantsVisibleColumns,
          spacePlantsView: state.spacePlantsView,
          spacePlantsVisibleColumns: state.spacePlantsVisibleColumns,
          spacesSearchQuery: state.spacesSearchQuery,
          dashboardDisplayMode: state.dashboardDisplayMode,
          answerMode: state.answerMode,
          textSize: state.textSize,
          chatTextSize: state.chatTextSize,
          theme: state.theme,
        }),
      }
    ),
    { name: 'ui-store' }
  )
);
