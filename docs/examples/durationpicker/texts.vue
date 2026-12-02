<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Type">
                <n-select v-model="binds.type" :options="types" />
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="binds.disabled">Disable durationpicker</n-switch>
            </n-form-item>
            <n-form-item label="Clearable">
                <n-switch v-model="binds.clearable">Enable clear button</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-durationpicker class="demo-grow" v-model="form.value" v-bind="binds" dates=":count Tag|:count Tage" hours=":count Stunde|:count Stunden" minutes=":count Minute|:count Minuten" seconds=":count Sekunde|:count Sekunden" />
                <code>{{ JSON.stringify(form.value) }}</code>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Types } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', type: 'primary', disabled: false, clearable: false,
            },
            form: {
                value: 9000,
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

    },

};
</script>