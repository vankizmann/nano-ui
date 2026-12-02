<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Format">
                <n-select v-model="binds.format" :options="formats" />
            </n-form-item>
            <n-form-item label="Precision">
                <n-input-number v-model="binds.precision" :min="0" :max="4" />
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="binds.disabled">Disable input</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <div class="demo-grow">
                    <n-input-number v-model="form.value" v-bind="binds" :max="100000" />
                </div>
                <code>{{ JSON.stringify(form.value) }}</code>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, NumberFormats } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', format: '$:count', precision: 2, disabled: false,
            },
            form: {
                value: 1234.5,
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

        formats()
        {
            return NumberFormats;
        },

    },

};
</script>