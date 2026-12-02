<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Min">
                <n-input-number v-model="binds.min" :min="0" :max="5" />
            </n-form-item>
            <n-form-item label="Max">
                <n-input-number v-model="binds.max" :min="5" :max="100" />
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="binds.disabled">Disable input</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <div class="demo-grow">
                    <n-input-number v-model="form.value" v-bind="binds" />
                </div>
                <code>{{ JSON.stringify(form.value) }}</code>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', min: 0, max: 10, disabled: false,
            },
            form: {
                value: 5,
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

    },

};
</script>