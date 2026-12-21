import Chart from 'chart.js/auto';
import type { TooltipItem, ChartOptions } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import annotationPlugin from 'chartjs-plugin-annotation';
import { formatTime, formatTimeFromSeconds } from './utils';
import type { BrevilleRecipe } from './types';
import { Scatter } from 'react-chartjs-2';

Chart.register(ChartDataLabels, annotationPlugin);

const POINT_RADIUS = 3;
const DEFAULT_COLOR = '#fb923c';

const REFERENCES = [
  // { name: 'Avocado Oil', temp: 500 }, // Refined, 500..520F
  { name: 'Duck Fat', temp: 380 }, // 375..390F
  { name: 'Olive Oil', temp: 350 }, // Extra Virgin, 350..410F
  { name: 'Butter', temp: 325 }, // 300..350F
  { name: 'Water', temp: 212 },
];

type RecipeChartProps = {
  recipes: BrevilleRecipe[];
  names: string[];
  toggleName: (name: string) => void;
};

export default function BrevilleRecipeChart({
  recipes,
  names,
  toggleName,
}: RecipeChartProps) {
  const isOn = (name: string) => names.includes(name);

  const datasets = [
    {
      data: recipes as unknown as { x: number; y: number }[],
      parsing: {
        xAxisKey: 'totalSeconds',
        yAxisKey: 'temp',
      },
      pointRadius: ({ raw }: { raw: unknown }) =>
        isOn((raw as BrevilleRecipe).name) ? POINT_RADIUS * 2 : POINT_RADIUS,
      pointHoverRadius: POINT_RADIUS * 2,
    },
  ];

  const options: ChartOptions<'scatter'> = {
    responsive: true,
    animation: false,
    onClick: (_, elements) => {
      const first = elements[0];
      if (first) toggleName(recipes[first.index]?.name ?? '');
    },
    plugins: {
      legend: {
        display: false,
      },
      datalabels: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#18181b',
        borderColor: '#3f3f46',
        borderWidth: 1,
        titleColor: '#fafafa',
        bodyColor: '#a1a1aa',
        padding: 12,
        callbacks: {
          title: (items: TooltipItem<'scatter'>[]) => {
            const recipe = items[0]?.raw as BrevilleRecipe;
            return `${recipe.name} ${recipe.temp}F ${formatTime(recipe)}`;
          },
          label: () => '',
        },
      },
      annotation: {
        annotations: Object.fromEntries(
          REFERENCES.map(({ name, temp }) => [
            name,
            {
              type: 'line' as const,
              yMin: temp,
              yMax: temp,
              borderColor: DEFAULT_COLOR,
              borderWidth: 1,
              borderDash: [3, 5],
              label: {
                display: true,
                content: `${name} (${temp}°F)`,
                position: 'end' as const,
                color: DEFAULT_COLOR,
                font: {
                  size: 10,
                },
                padding: 3,
              },
            },
          ]),
        ),
      },
    },
    scales: {
      x: {
        grid: { color: '#27272a' },
        ticks: {
          color: '#71717a',
          stepSize: 10,
          font: { size: 9 },
          callback: formatTimeFromSeconds,
        },
      },
      y: {
        grid: { color: '#27272a' },
        ticks: {
          color: '#71717a',
          stepSize: 10,
          font: { size: 9 },
          callback: (v) => `${v}F`,
        },
      },
    },
  };

  return <Scatter data={{ datasets }} options={options} />;
}
