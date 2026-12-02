<template>
    <div class="demo-display">
        <n-form>
            <n-config :model-value="form" :config="config" />
        </n-form>
        <h3>Value</h3>
        <code>{{ JSON.stringify(form) }}</code>
    </div>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { FormConfig } from "@demo-data";

export default {

    data()
    {
        return {
            form: {
                name: 'Jane', newsletter: false, email: '',
            },
        };
    },

    computed: {

        config()
        {
            return FormConfig;
        },

    },

};
</script>