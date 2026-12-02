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
                <n-switch v-model="binds.disabled">Disable the select</n-switch>
            </n-form-item>
            <n-form-item label="Clearable">
                <n-switch v-model="binds.clearable">Show a clear button</n-switch>
            </n-form-item>
            <n-form-item label="Collapse">
                <n-switch v-model="binds.collapse">Collapse selected items</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-select class="demo-grow" v-model="form.values" v-bind="binds" :multiple="true" :allow-create="true" :options="options" />
                <code>{{ form.values }}</code>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Types, Options } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', type: 'primary', disabled: false, clearable: false, collapse: false,
            },
            form: {
                values: ['Foobar', 'option2'],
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
            return Options;
        },

    },

};
</script>