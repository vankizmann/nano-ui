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
            <n-form v-bind="binds" :form="form" :errors="errors">
                <n-form-item prop="username" label="Username">
                    <n-input v-model="form.username" />
                </n-form-item>
                <n-form-item prop="email" label="Email">
                    <n-input v-model="form.email" />
                </n-form-item>
                <div class="demo-row">
                    <n-button type="primary" @click="submit">Submit</n-button>
                    <n-button type="default" @click="errors = {}">Clear errors</n-button>
                </div>
                <h3>Error bag</h3>
                <n-form-bag />
                <n-empty-icon v-if="empty">No errors, press Submit to add some</n-empty-icon>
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
                username: 'ada', email: 'ada@example',
            },
            errors: {},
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

        empty()
        {
            return Object.keys(this.errors).length === 0;
        },

    },

    methods: {

        submit()
        {
            // The answer a server could send back for this form.
            this.errors = {
                username: 'This username is already taken',
                email: ['This email is not valid', 'This email is already registered'],
            };
        },

    },

};
</script>