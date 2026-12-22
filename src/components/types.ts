import type { CabinetConfig, CopyDict, Lang } from '../config/cabinet.schema';

export interface SectionProps {
  config: CabinetConfig;
  copy: CopyDict;
  lang: Lang;
}
