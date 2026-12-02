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
            <n-form v-bind="binds" :form="form">
                <n-form-item prop="title" label="Title">
                    <n-input v-model="form.title" />
                </n-form-item>
                <n-form-item prop="publishAt" label="Publish at" :conditional="true" v-model="form.schedule">
                    <n-datetimepicker v-model="form.publishAt" />
                </n-form-item>
                <n-form-item prop="password" label="Password protection" :conditional="true" v-model="form.protect">
                    <n-input v-model="form.password" />
                </n-form-item>
            </n-form>
            <h3>Value</h3>
            <code>{{ JSON.stringify(form) }}</code>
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
                title: 'Release notes', schedule: false, publishAt: null, protect: true, password: 'secret',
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