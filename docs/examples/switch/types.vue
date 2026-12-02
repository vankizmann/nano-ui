<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Off type">
                <n-select v-model="binds.offType" :options="types" />
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="binds.disabled">Activate disable state</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-switch v-for="(label, type) in variants" :key="type" v-model="form[type]" v-bind="binds" :on-type="type">{{ label }}</n-switch>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Types, Variants } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', offType: 'default', disabled: false,
            },
            form: {
                primary: true, secondary: true, success: true, warning: true, danger: true, info: true,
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

        variants()
        {
            return Variants;
        },

    },

};
</script>