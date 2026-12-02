<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Align">
                <n-select v-model="binds.align" :options="aligns" />
            </n-form-item>
            <n-form-item label="Type">
                <n-select v-model="binds.type" :options="types" />
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="disabled">Disable the checkboxes</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-checkbox-group v-model="form.value" v-bind="binds" view="button">
                    <n-checkbox value="option1" :disabled="disabled">Option 1</n-checkbox>
                    <n-checkbox value="option2" :disabled="disabled">Option 2</n-checkbox>
                    <n-checkbox value="option3" :disabled="disabled">Option 3</n-checkbox>
                </n-checkbox-group>
            </div>
            <h3>Value</h3>
            <code>{{ JSON.stringify(form.value) }}</code>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Aligns, Types } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', align: 'horizontal', type: 'primary',
            },
            disabled: false,
            form: {
                value: ['option1'],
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

        types()
        {
            return Types;
        },

    },

};
</script>