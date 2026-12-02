<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Min width">
                <n-input-number v-model="binds.minWidth" :step-size="10" :min="60" :max="120" />
            </n-form-item>
            <n-form-item label="Max width">
                <n-input-number v-model="binds.maxWidth" :step-size="10" :min="200" :max="400" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-box" style="display: flex; height: 300px">
                <n-resizer v-model="form.left" v-bind="binds" :group="group" style="padding: 20px; border-right: 1px solid var(--vp-c-divider)">
                    <strong>Panel 1</strong>
                    <p>Starts with a width of 200 pixels.</p>
                </n-resizer>
                <n-resizer v-model="form.right" v-bind="binds" :group="group" flex="0 0 30%" style="padding: 20px; border-right: 1px solid var(--vp-c-divider)">
                    <strong>Panel 2</strong>
                    <p>Starts without a width and takes 30% of the box.</p>
                </n-resizer>
                <div style="flex: 1 1 0; padding: 20px">
                    <strong>Main content</strong>
                    <p>Drag and release either handle.</p>
                </div>
            </div>
            <h3>Value</h3>
            <code>{{ JSON.stringify(form) }}</code>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { ResizerGroup } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                minWidth: 100, maxWidth: 300,
            },
            form: {
                left: 200, right: null,
            },
        };
    },

    computed: {

        group()
        {
            return ResizerGroup;
        },

    },

};
</script>