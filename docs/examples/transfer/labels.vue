<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Type">
                <n-select v-model="binds.type" :options="types" />
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="binds.disabled">Disable transfer</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <n-transfer v-model="form.value" v-bind="binds" :options="options" label-prop="name" unique-prop="code" source-label="Available" target-label="Chosen" source-placeholder="Search available" target-placeholder="Search chosen" />
            <h3>Value</h3>
            <pre><code>{{ JSON.stringify(form.value, null, 4) }}</code></pre>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Types, Countries } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', type: 'primary', disabled: false,
            },
            form: {
                value: [],
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

        types()
        {
            return Types;
        },

        options()
        {
            return Countries;
        },

    },

};
</script>