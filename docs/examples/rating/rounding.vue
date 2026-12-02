<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Value">
                <n-input-number v-model="form.value" :min="0" :max="5" :step-size="0.25" :precision="2" />
            </n-form-item>
            <n-form-item label="Step size">
                <n-input-number v-model="binds.stepSize" :min="0.5" :max="1" :step-size="0.5" :precision="1" />
            </n-form-item>
            <n-form-item label="Decimals">
                <n-input-number v-model="binds.decimals" :min="0" :max="2" />
            </n-form-item>
            <n-form-item label="Closest value">
                <n-switch v-model="binds.closestValue">Show the rounded value</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-rating :model-value="form.value" v-bind="binds" />
            </div>
            <h3>Value</h3>
            <code>{{ form.value }}</code>
        </div>
    </n-form>
</template>

<script>
export default {

    data()
    {
        return {
            binds: {
                stepSize: 0.5, decimals: 1, closestValue: true,
            },
            form: {
                value: 3.75,
            },
        };
    },

};
</script>