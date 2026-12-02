<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Align">
                <n-select v-model="binds.align" :options="aligns" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <n-form v-bind="binds" :form="form" v-model:dirty="dirty">
                <n-form-item prop="name" label="Name">
                    <n-input v-model="form.name" />
                </n-form-item>
                <n-form-item prop="notes" label="Notes">
                    <n-textarea v-model="form.notes" />
                </n-form-item>
                <div class="demo-row">
                    <n-button type="primary" :disabled="! dirty" @click="save">Save</n-button>
                    <code>dirty: {{ dirty }}</code>
                </div>
            </n-form>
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
                size: 'md', align: 'vertical',
            },
            form: {
                name: 'Ada Lovelace', notes: '',
            },
            dirty: false,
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

    methods: {

        save()
        {
            this.Notify.make('Saved', 'success');
            this.dirty = false;
        },

    },

};
</script>