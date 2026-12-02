<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Closable">
                <n-switch v-model="binds.closable">Close on backdrop click or Escape</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-button type="primary" @click="open">Show alert</n-button>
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
                closable: false,
            },
        };
    },

    methods: {

        open()
        {
            const options = {
                text: 'The file is too large.', closable: this.binds.closable,
            };

            this.Alert.make(options, 'warning');
        },

    },

};
</script>