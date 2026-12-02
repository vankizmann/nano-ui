<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="binds.disabled">Disable the cascader</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-cascader class="demo-grow" v-model:split-value="form.split" v-bind="binds" :options="options" />
                <code>{{ form.split }}</code>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, CascaderOptions } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', disabled: false,
            },
            form: {
                split: 'lenovo',
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

        options()
        {
            return CascaderOptions;
        },

    },

};
</script>