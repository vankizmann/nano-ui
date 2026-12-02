<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Native type">
                <n-select v-model="binds.nativeType" :options="natives" />
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="binds.disabled">Activate disable state</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <div class="demo-grow">
                    <n-input v-model="form.value" v-bind="binds" />
                </div>
                <code>{{ JSON.stringify(form.value) }}</code>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, NativeTypes } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', nativeType: 'password', disabled: false,
            },
            form: {
                value: 'secret',
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

        natives()
        {
            return NativeTypes;
        },

    },

};
</script>