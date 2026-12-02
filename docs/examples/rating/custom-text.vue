<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Type">
                <n-select v-model="binds.type" :options="types" />
            </n-form-item>
            <n-form-item label="Value">
                <n-input-number v-model="form.value" :min="0" :max="5" :step-size="0.5" :precision="1" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-rating :model-value="form.value" v-bind="binds" stars-text="Not rated yet|:count of 5|:count of 5" />
            </div>
            <h3>Value</h3>
            <code>{{ form.value }}</code>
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
                size: 'md', type: 'primary',
            },
            form: {
                value: 3.5,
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