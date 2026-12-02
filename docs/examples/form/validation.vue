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
                <n-form-item prop="name" label="Name" :rules="['required']">
                    <n-input v-model="form.name" />
                </n-form-item>
                <n-form-item prop="email" label="Email" :rules="['required', 'email']">
                    <n-input v-model="form.email" />
                </n-form-item>
                <n-form-item prop="password" label="Password" :rules="['required', 'minlength:7']">
                    <n-input v-model="form.password" native-type="password" />
                </n-form-item>
                <n-form-item prop="confirm" label="Repeat password" :rules="['same:password']">
                    <n-input v-model="form.confirm" native-type="password" />
                </n-form-item>
                <n-form-item prop="age" label="Age" :rules="['min:18', 'max:99']">
                    <n-input-number v-model="form.age" />
                </n-form-item>
                <n-form-item prop="terms" :rules="['required']">
                    <n-checkbox v-model="form.terms">I accept the terms</n-checkbox>
                </n-form-item>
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
                name: '', email: '', password: '', confirm: '', age: null, terms: false,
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