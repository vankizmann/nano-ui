<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Minimum (ms)">
                <n-input-number v-model="binds.minimum" :min="0" :max="2000" :step-size="100" />
            </n-form-item>
            <n-form-item label="Debounce (ms)">
                <n-input-number v-model="binds.debounce" :min="0" :max="2000" :step-size="100" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-button type="primary" @click="load">Load for 50 ms</n-button>
            </div>
            <div class="demo-row">
                <n-loader v-bind="binds" class="demo-box demo-grow" style="padding: 24px">
                    <p>After the load ends, the loader stays visible for the minimum and the debounce time, so quick loads do not flicker.</p>
                </n-loader>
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
                minimum: 500, debounce: 500, visible: false,
            },
        };
    },

    methods: {

        load()
        {
            this.binds.visible = true;

            // The load itself is over after 50 ms.
            setTimeout(() => this.binds.visible = false, 50);
        },

    },

};
</script>