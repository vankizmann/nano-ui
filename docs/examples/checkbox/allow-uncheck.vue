<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Align">
                <n-select v-model="binds.align" :options="aligns" />
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="disabled">Disable the checkboxes</n-switch>
            </n-form-item>
            <n-form-item label="Allow uncheck">
                <n-switch v-model="allowUncheck">Allow to uncheck</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-checkbox-group v-model="form.value" v-bind="binds">
                    <n-checkbox value="option1" :disabled="disabled" :allow-uncheck="allowUncheck">Option 1</n-checkbox>
                    <n-checkbox value="option2" :disabled="disabled" :allow-uncheck="allowUncheck">Option 2</n-checkbox>
                    <n-checkbox value="option3" :disabled="disabled" :allow-uncheck="allowUncheck">Option 3</n-checkbox>
                </n-checkbox-group>
            </div>
            <h3>Value</h3>
            <code>{{ JSON.stringify(form.value) }}</code>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Aligns } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', align: 'horizontal',
            },
            disabled: true,
            allowUncheck: true,
            form: {
                value: ['option1', 'option2'],
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

        aligns()
        {
            return Aligns;
        },

    },

};
</script>