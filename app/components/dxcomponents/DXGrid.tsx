'use client';

import DataGrid, {
  FilterRow,
  HeaderFilter,
  GroupPanel,
  SearchPanel,
  Grouping,
} from "devextreme-react/data-grid";

interface DXGridProps {
  data?: any[];
}

function DXGrid({ data = [] }: DXGridProps) {
  return (
    // @ts-ignore - DevExtreme 21.2.5 has compatibility issues with React 19
    <DataGrid 
      dataSource={data}
      allowColumnReordering={true}
      rowAlternationEnabled={true}
      showBorders={true}
      width="100%"
    >
      <FilterRow visible={true} />
      <HeaderFilter visible={true} />
      <GroupPanel visible={true} />
      <SearchPanel visible={true} highlightCaseSensitive={true} />
      <Grouping autoExpandAll={false} />
    </DataGrid>
  );
}

export default DXGrid;