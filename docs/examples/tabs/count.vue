<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Show count">
                <n-switch v-model="binds.showCount">Show the counters</n-switch>
            </n-form-item>
            <n-form-item label="Float">
                <n-switch v-model="binds.float">Float the headers</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <n-tabs v-model="form.value" :float="binds.float">
                <n-tabs-item name="users" label="Users" :count="users" :show-count="binds.showCount">
                    <p>The counter shows the items of the array.</p>
                </n-tabs-item>
                <n-tabs-item name="note" label="Note" :count="form.note" :show-count="binds.showCount">
                    <n-input v-model="form.note" placeholder="Type a note" />
                </n-tabs-item>
                <n-tabs-item name="folders" label="Folders" :count="folders" :show-count="binds.showCount">
                    <p>The counter shows the keys of the object.</p>
                </n-tabs-item>
                <n-tabs-item name="empty" label="Empty" :count="null" :show-count="binds.showCount">
                    <p>A count of null shows 0.</p>
                </n-tabs-item>
            </n-tabs>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Users } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                showCount: true, float: false,
            },
            form: {
                value: 'users', note: 'Hello',
            },
        };
    },

    computed: {

        users()
        {
            return Users;
        },

        folders()
        {
            return { inbox: 12, sent: 4, archive: 30 };
        },

    },

};
</script>