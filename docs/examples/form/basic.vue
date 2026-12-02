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
                <n-form-item prop="name" label="Name">
                    <n-input v-model="form.name" />
                </n-form-item>
                <n-form-item prop="email" label="Email">
                    <n-input v-model="form.email" />
                </n-form-item>
                <n-form-item prop="role" label="Role">
                    <n-select v-model="form.role" :options="roles" />
                </n-form-item>
                <n-form-item prop="subscribe" label="Newsletter">
                    <n-switch v-model="form.subscribe">Subscribe to newsletter</n-switch>
                </n-form-item>
            </n-form>
            <h3>Value</h3>
            <code>{{ JSON.stringify(form) }}</code>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Aligns, Roles } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', align: 'vertical',
            },
            form: {
                name: '', email: '', role: 'editor', subscribe: false,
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

        roles()
        {
            return Roles;
        },

    },

};
</script>