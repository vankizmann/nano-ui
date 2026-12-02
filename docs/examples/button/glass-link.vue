<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Icon">
                <n-select v-model="binds.icon" placeholder="Icon" :clearable="true" :options="icons" />
            </n-form-item>
            <n-form-item label="Position">
                <n-select v-model="binds.iconPosition" :options="positions" />
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="binds.disabled">Activate disable state</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-button v-for="(label, type) in variants" :key="type" v-bind="binds" :glass="true" :link="true" :type="type">{{ label }}</n-button>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Icons, Positions, Variants } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', icon: null, iconPosition: 'before', disabled: false,
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

        icons()
        {
            return Icons;
        },

        positions()
        {
            return Positions;
        },

        variants()
        {
            return Variants;
        },

    },

};
</script>