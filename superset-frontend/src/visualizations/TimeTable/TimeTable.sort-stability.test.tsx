/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import { render } from '@superset-ui/core/spec';
import TimeTable from './TimeTable';

const mockCaptures: unknown[] = [];

jest.mock('@superset-ui/core/components', () => ({
  __esModule: true,
  TableView: (props: Record<string, unknown>) => {
    mockCaptures.push(props.initialSortBy);
    return <table data-testid="mock-table-view" />;
  },
  InfoTooltip: () => null,
}));

beforeEach(() => {
  mockCaptures.length = 0;
});

test('initialSortBy reference is stable across re-renders (useMemo regression)', () => {
  const columnConfigs = [
    {
      key: 'col-a',
      label: 'Column A',
      colType: 'time',
      bounds: [null, null],
      comparisonType: '',
      d3format: '',
      timeLag: 0,
    },
  ];

  const data = {
    '2020-01-01 00:00:00': { 'SUM(sales)': 100 },
  };

  const rows = [{ label: 'SUM(sales)', metric_name: 'SUM(sales)' }];

  const props = {
    className: '',
    height: 400,
    data,
    columnConfigs,
    rows,
    rowType: 'column' as const,
    url: '',
  };

  const { rerender } = render(<TimeTable {...props} />);
  rerender(<TimeTable {...props} />);

  expect(mockCaptures.length).toBeGreaterThanOrEqual(2);
  expect(mockCaptures[0]).toBe(mockCaptures[mockCaptures.length - 1]);
});
