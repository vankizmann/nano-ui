<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Type">
                <n-select v-model="binds.type" :options="types" />
            </n-form-item>
            <n-form-item label="Trigger">
                <n-select v-model="binds.trigger" :options="triggers" />
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="binds.disabled">Disable the panel</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-cascader-panel class="demo-box" v-model="form.value" v-bind="binds" :options="options" />
                <code>{{ form.value }}</code>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Types, Triggers, CascaderOptions } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', type: 'primary', trigger: 'hover', disabled: false,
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

        triggers()
        {
            return Triggers;
        },

        options()
        {
            return CascaderOptions;
        },

    },

};
</script>