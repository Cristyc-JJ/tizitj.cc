import type { Theme } from 'vitepress';
import ThemeRoot from './layouts/ThemeRoot.vue';

import './styles/tokens.css';
import './styles/base.css';
import './styles/motion.css';

// 全局注册 8 大原创数据工具与核心推荐组件，供任意 Markdown 研究文章直接内嵌交互使用
import EdgeNovaSpotlight from './components/EdgeNovaSpotlight.vue';
import RankingBoard from './components/RankingBoard.vue';
import ClientCompatibilityFinder from './components/tools/ClientCompatibilityFinder.vue';
import LineArchitectureDiagram from './components/tools/LineArchitectureDiagram.vue';
import MonthlyCostCalculator from './components/tools/MonthlyCostCalculator.vue';
import MultiplierCostCalculator from './components/tools/MultiplierCostCalculator.vue';
import PlanComparisonMatrix from './components/tools/PlanComparisonMatrix.vue';
import PrePurchaseChecklist from './components/tools/PrePurchaseChecklist.vue';
import PriceHistoryLedger from './components/tools/PriceHistoryLedger.vue';
import VerificationTimeline from './components/tools/VerificationTimeline.vue';

const theme: Theme = {
  Layout: ThemeRoot,
  enhanceApp({ app }) {
    app.component('EdgeNovaSpotlight', EdgeNovaSpotlight);
    app.component('RankingBoard', RankingBoard);
    app.component('MonthlyCostCalculator', MonthlyCostCalculator);
    app.component('MultiplierCostCalculator', MultiplierCostCalculator);
    app.component('PlanComparisonMatrix', PlanComparisonMatrix);
    app.component('ClientCompatibilityFinder', ClientCompatibilityFinder);
    app.component('VerificationTimeline', VerificationTimeline);
    app.component('PrePurchaseChecklist', PrePurchaseChecklist);
    app.component('LineArchitectureDiagram', LineArchitectureDiagram);
    app.component('PriceHistoryLedger', PriceHistoryLedger);
  }
};

export default theme;
