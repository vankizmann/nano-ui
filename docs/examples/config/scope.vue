<template>
    <div class="demo-display">
        <n-form>
            <n-config :model-value="form" :scope="scope" :config="config" />
        </n-form>
        <h3>Value</h3>
        <code>{{ JSON.stringify(form) }}</code>
    </div>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { ScopeConfig } from "@demo-data";

export default {

    data()
    {
        return {
            form: {
                count: 3,
            },
        };
    },

    computed: {

        scope()
        {
            return {
                limit: 10, reset: this.reset,
            };
        },

        config()
        {
            return ScopeConfig;
        },

    },

    methods: {

        reset()
        {
            this.form.count = 0;
        },

    },

};
</script>