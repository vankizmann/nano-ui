<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Duration (ms)">
                <n-input-number v-model="binds.duration" :min="500" :max="10000" :step-size="500" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-button type="primary" @click="open">Show notification</n-button>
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
                duration: 1500,
            },
        };
    },

    methods: {

        open()
        {
            const options = {
                text: 'Closes after ' + this.binds.duration + ' ms', duration: this.binds.duration,
            };

            this.Notify.make(options, 'info');
        },

    },

};
</script>