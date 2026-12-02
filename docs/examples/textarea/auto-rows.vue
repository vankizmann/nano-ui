<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Auto rows">
                <n-switch v-model="binds.autoRows">Enable auto rows</n-switch>
            </n-form-item>
            <n-form-item label="Min rows">
                <n-input-number v-model="binds.minRows" :min="1" />
            </n-form-item>
            <n-form-item label="Max rows">
                <n-input-number v-model="binds.maxRows" :min="1" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <div class="demo-grow">
                    <n-textarea v-model="form.value" v-bind="binds" placeholder="Press enter to add lines..." />
                </div>
            </div>
            <h3>Value</h3>
            <code>{{ JSON.stringify(form.value) }}</code>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', autoRows: true, minRows: 2, maxRows: 8,
            },
            form: {
                value: '',
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

    },

};
</script>