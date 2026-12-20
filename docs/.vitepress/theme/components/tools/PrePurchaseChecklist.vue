<script setup lang="ts">
import { computed, ref } from 'vue';

interface CheckItem {
  id: string;
  title: string;
  detail: string;
  checked: boolean;
}

const items = ref<CheckItem[]>([
  {
    id: 'c1',
    title: '确认首单优先选择月付（或已验证过该品牌的本地晚高峰体验）',
    detail: '多数专线服务明确无理由不退款（如极连云、光年梯），未经本地宽带晚高峰（20:00–23:00）实测前切勿直接支付多年付。',
    checked: false
  },
  {
    id: 'c2',
    title: '已看清“月均折算价”与“真实月付价”的区别',
    detail: '例如约 ¥5.9/月属于年付叠加优惠码后的全年均摊值（一次需付约 ¥71.2），而非每月扣款 ¥5.9。',
    checked: false
  },
  {
    id: 'c3',
    title: '已核查主力节点的流量倍率（1x 还是 2x/3x）',
    detail: '1x 倍率下 100GB 即真实可用 100GB；若高阶专线节点标注 2x–3x，实际可消耗流量会按比例缩减。',
    checked: false
  },
  {
    id: 'c4',
    title: '已核对自身客户端内核与服务商协议是否兼容',
    detail: '使用 VLESS 或 Hysteria2 协议的品牌（如光年梯、可信云）必须搭配 Clash Verge Rev (Mihomo)、sing-box、FlClash、Hiddify 或新版小火箭。',
    checked: false
  },
  {
    id: 'c5',
    title: '已确认同时在线设备/IP 限制是否满足家庭或多端需求',
    detail: '同时在电脑、手机、平板及软路由挂机的用户，优先核对“不限同时在线设备”条款。',
    checked: false
  },
  {
    id: 'c6',
    title: '已确认 AI 或流媒体目标地区节点（非仅含香港节点）',
    detail: 'ChatGPT、Claude、Gemini 官方不支持香港地区 IP，务必确保套餐包含美国、日本或新加坡等支持地区。',
    checked: false
  },
  {
    id: 'c7',
    title: '已在结算页面输入并点击验证优惠码是否实际减免',
    detail: '输入优惠码（如 xk808 / GNT80 / kxy80 / 7 折码等）后需点击验证按钮，确认应付总额确实下降后再付款。',
    checked: false
  },
  {
    id: 'c8',
    title: '注册第三方机场面板时已使用独立随机密码（不复用主邮箱密码）',
    detail: '良好的账号安全隔离习惯可彻底规避任何中小面板潜在撞库风险。',
    checked: false
  }
]);

const checkedCount = computed(() => items.value.filter((i) => i.checked).length);
const readinessText = computed(() => {
  if (checkedCount.value === items.value.length) return '全部 8 项核查完毕，当前选购决策风险已充分受控。';
  if (checkedCount.value >= 5) return `已确认 ${checkedCount.value}/8 项，建议补齐剩余勾选项后再下单。`;
  return `当前仅确认 ${checkedCount.value}/8 项，请逐条核对以避免买错周期或协议不兼容。`;
});
</script>

<template>
  <section class="checklist-box prism-glass-card prism-light-sweep" aria-label="梯子购买前检查清单">
    <div class="cl-head">
      <div>
        <span class="prism-badge prism-badge--spectrum">原创工具六 · 下单前 3 分钟防坑自检</span>
        <h3>梯子购买前完整核查清单</h3>
      </div>
      <div class="cl-score tabular-nums">{{ checkedCount }} / {{ items.length }} 已核实</div>
    </div>

    <p class="cl-status">{{ readinessText }}</p>

    <div class="cl-grid">
      <label v-for="item in items" :key="item.id" class="cl-item" :class="{ 'is-done': item.checked }">
        <input v-model="item.checked" type="checkbox" />
        <div class="cl-text">
          <strong>{{ item.title }}</strong>
          <span>{{ item.detail }}</span>
        </div>
      </label>
    </div>
  </section>
</template>

<style scoped>
.checklist-box {
  padding: 24px 26px;
  margin: 24px 0;
}

.cl-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.cl-head h3 {
  margin: 8px 0 0;
  font-size: 19px;
}

.cl-score {
  background: var(--prism-accent-spectrum);
  color: #FFFFFF;
  padding: 6px 14px;
  border-radius: 99px;
  font-size: 13.5px;
  font-weight: 800;
}

.cl-status {
  margin: 10px 0 16px;
  font-size: 13.8px;
  font-weight: 600;
  color: var(--prism-ink-secondary);
}

.cl-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.cl-item {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  padding: 14px 15px;
  border-radius: 15px;
  background: #FFFFFF;
  cursor: pointer;
  transition: background-color 0.16s ease;
}

.cl-item.is-done {
  background: rgba(195, 237, 230, 0.34);
}

.cl-item input {
  margin-top: 4px;
  width: 17px;
  height: 17px;
  accent-color: var(--prism-accent-spectrum);
  flex-shrink: 0;
}

.cl-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.cl-text strong {
  font-size: 14px;
  color: var(--prism-ink-primary);
  line-height: 1.45;
}

.cl-text span {
  font-size: 12.5px;
  color: var(--prism-ink-secondary);
  line-height: 1.55;
}

@media (max-width: 820px) {
  .cl-grid {
    grid-template-columns: 1fr;
  }
}
</style>
