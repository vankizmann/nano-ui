<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Type">
                <n-select v-model="binds.type" :options="types" />
            </n-form-item>
            <n-form-item label="Jump">
                <n-switch v-model="binds.allowJump">Open on click</n-switch>
            </n-form-item>
            <n-form-item label="Complete">
                <n-switch v-model="binds.renderComplete">Show complete</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <n-steps v-model="form.value" :render-navigation="true" v-bind="binds" @complete="complete">
                <n-steps-item name="cart" label="Cart" description="Check your items">
                    <strong>Cart</strong>
                    <p>Three items, ready to order.</p>
                </n-steps-item>
                <n-steps-item name="address" label="Address" description="Where it goes">
                    <strong>Address</strong>
                    <p>The order goes to your saved address.</p>
                </n-steps-item>
                <n-steps-item name="payment" label="Payment" description="How you pay">
                    <strong>Payment</strong>
                    <p>Paid by invoice.</p>
                </n-steps-item>
                <n-steps-item name="done" label="Done" icon="fa fa-flag-checkered">
                    <strong>Done</strong>
                    <p>Thank you for your order.</p>
                </n-steps-item>
            </n-steps>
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
                size: 'md', type: 'primary', allowJump: false, renderComplete: true,
            },
            form: {
                value: 'cart',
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

    methods: {

        complete(name)
        {
            this.Notify.make({ text: 'Completed on step ' + name + '.' }, 'success');
        },

    },

};
</script>