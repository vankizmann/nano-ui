<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Min width">
                <n-input-number v-model="binds.minWidth" :step-size="10" :min="60" :max="200" />
            </n-form-item>
            <n-form-item label="Max width">
                <n-input-number v-model="binds.maxWidth" :step-size="10" :min="200" :max="600" />
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="binds.disabled">Hide the handle</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-box" style="display: flex; height: 300px">
                <n-resizer v-model="form.value" v-bind="binds" direction="right" style="padding: 20px; border-right: 1px solid var(--vp-c-divider)">
                    <strong>Resizable panel</strong>
                    <p>Drag the handle to resize this panel.</p>
                    <p>Current width: {{ form.value }}px</p>
                </n-resizer>
                <div style="flex: 1 1 0; padding: 20px">
                    <strong>Main content</strong>
                    <p>This area adapts to the size of the resizable panel.</p>
                </div>
            </div>
        </div>
    </n-form>
</template>

<script>
export default {

    data()
    {
        return {
            binds: {
                minWidth: 100, maxWidth: 500, disabled: false,
            },
            form: {
                value: 200,
            },
        };
    },

};
</script>