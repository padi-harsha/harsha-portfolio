export interface SystemLayerSpec {
  id: string;
  index: string;
  label: string;
  tech: string;
  color: string;
}

export const SYSTEM_LAYERS: SystemLayerSpec[] = [
  {
    id: 'frontend',
    index: '01',
    label: 'Interface Layer',
    tech: 'React · TypeScript · Tailwind CSS',
    color: '#6B8E7B',
  },
  {
    id: 'realtime',
    index: '02',
    label: 'Real-Time Stream',
    tech: 'Socket.IO · Live Rooms · Sync',
    color: '#B86443',
  },
  {
    id: 'backend',
    index: '03',
    label: 'API & Auth Core',
    tech: 'Node.js · Express · JWT · RBAC',
    color: '#243B35',
  },
  {
    id: 'database',
    index: '04',
    label: 'Data Persistence',
    tech: 'MongoDB · SQL · 13+ Models',
    color: '#B7C9B1',
  },
];
