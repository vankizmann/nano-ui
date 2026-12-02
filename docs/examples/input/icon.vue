<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Icon">
                <n-select v-model="binds.icon" :options="icons" />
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
                <div class="demo-grow">
                    <n-input v-model="form.value" v-bind="binds" placeholder="Search" @button-click="clicks++" />
                </div>
                <code>{{ clicks }} button clicks</code>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Icons, Positions } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', icon: 'fa fa-search', iconPosition: 'before', disabled: false,
            },
            form: {
                value: '',
            },
            clicks: 0,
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

    },

};
</script>