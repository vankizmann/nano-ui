<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Collapse">
                <n-select v-model="binds.collapse" options-value="$value" options-label="$index" :options="counts" />
            </n-form-item>
            <n-form-item label="Collapse first">
                <n-switch v-model="binds.collapseFirst">Hide the first label too</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-cascader class="demo-grow" v-model="form.value" v-bind="binds" :options="options" />
                <code>{{ form.value }}</code>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Counts, CascaderOptions } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', collapse: 2, collapseFirst: true,
            },
            form: {
                value: ['electronics', 'smartphones', 'apple'],
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

        counts()
        {
            return Counts;
        },

        options()
        {
            return CascaderOptions;
        },

    },

};
</script>