<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Type">
                <n-select v-model="binds.type" :options="types" />
            </n-form-item>
            <n-form-item label="Clearable">
                <n-switch v-model="binds.clearable">Enable clear button</n-switch>
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="binds.disabled">Disable datepicker</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-datepicker class="demo-grow" v-model:arrive="form.arrive" v-model:depart="form.depart" v-bind="binds" range :panels="2" />
            </div>
            <h3>Value</h3>
            <code>{{ JSON.stringify([form.arrive, form.depart]) }}</code>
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
                size: 'md', type: 'primary', clearable: false, disabled: false,
            },
            form: {
                arrive: null, depart: null,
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